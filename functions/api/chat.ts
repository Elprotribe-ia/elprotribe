import { agentInstructions } from "../../src/core/agent-prompts";
import { findAgent, type AgentDomain } from "../../src/core/agents";
import { planTask } from "../../src/core/orchestrator";

interface Env {
  GEMINI_API_KEY?: string;
  GEMINI_MODEL?: string;
  ELPRO_API_TOKEN?: string;
}

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });

const validAgent = (value: unknown): value is AgentDomain =>
  typeof value === "string" && Object.prototype.hasOwnProperty.call(agentInstructions, value);

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  if (!env.ELPRO_API_TOKEN || !env.GEMINI_API_KEY) {
    return json({ error: "Service IA non configuré. Ajoutez les secrets ELPRO_API_TOKEN et GEMINI_API_KEY dans Cloudflare." }, 503);
  }

  const authorization = request.headers.get("authorization") ?? "";
  if (authorization !== `Bearer ${env.ELPRO_API_TOKEN}`) {
    return json({ error: "Accès non autorisé." }, 401);
  }

  let body: { message?: unknown; agentId?: unknown };
  try {
    body = await request.json() as { message?: unknown; agentId?: unknown };
  } catch {
    return json({ error: "Corps JSON invalide." }, 400);
  }

  if (typeof body.message !== "string" || !body.message.trim() || body.message.length > 12000) {
    return json({ error: "Le message doit contenir entre 1 et 12 000 caractères." }, 400);
  }

  const plan = planTask(body.message);
  const primaryId: AgentDomain = validAgent(body.agentId) ? body.agentId : plan.primaryAgent;
  const supportIds = validAgent(body.agentId) ? [] : plan.supportingAgents;
  const primary = findAgent(primaryId);
  const team = [primaryId, ...supportIds].filter((id, index, list) => list.indexOf(id) === index);
  const specialistBriefs = team.map((id) => {
    const agent = findAgent(id);
    return `## ${agent?.name ?? id}\n${agentInstructions[id]}`;
  }).join("\n\n");

  const model = env.GEMINI_MODEL || "gemini-2.5-flash";
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(env.GEMINI_API_KEY)}`;
  const prompt = [
    "Tu es ELPRO TRIBE, un assistant multi-agents. Réponds en français sauf demande contraire.",
    "L'orchestrateur coordonne les spécialistes suivants. Ils contribuent à une seule réponse cohérente ; ne prétends pas qu'ils sont des modèles séparés.",
    specialistBriefs,
    "Respecte les limites de sécurité et de confidentialité. N'invente pas d'exécution, de fichiers modifiés ou de résultats externes.",
    `Expert principal : ${primary?.name ?? primaryId}.`,
    `Demande utilisateur :\n${body.message.trim()}`,
  ].join("\n\n");

  const upstream = await fetch(endpoint, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: { temperature: 0.35, maxOutputTokens: 4096 },
    }),
  });

  if (!upstream.ok) {
    const detail = await upstream.text();
    return json({ error: "Le fournisseur IA a refusé la requête.", detail: detail.slice(0, 500) }, 502);
  }

  const result = await upstream.json() as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };
  const text = result.candidates?.[0]?.content?.parts?.map((part) => part.text ?? "").join("").trim();
  if (!text) return json({ error: "Le fournisseur IA n'a retourné aucune réponse exploitable." }, 502);

  return json({
    text,
    provider: "Google Gemini",
    model,
    routing: { primaryAgent: primaryId, supportingAgents: supportIds },
  });
};
