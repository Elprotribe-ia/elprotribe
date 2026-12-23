import { getAgentRoster } from "../../src/core/orchestrator";

interface Env {
  DB?: D1Database;
  AI_GATEWAY_URL?: string;
  AI_API_KEY?: string;
}

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });

export const onRequest: PagesFunction<Env> = async ({ request, env }) => {
  const url = new URL(request.url);
  if (request.method !== "GET") return json({ error: "Méthode non autorisée." }, 405);

  if (url.pathname === "/api/health") {
    return json({
      name: "ELPRO TRIBE API",
      status: "online",
      version: "0.1.0",
      services: {
        database: env.DB ? "configured" : "not_configured",
        ai: env.AI_GATEWAY_URL && env.AI_API_KEY ? "configured" : "not_configured",
        sandbox: "disabled",
      },
    });
  }

  if (url.pathname === "/api/agents") return json({ agents: getAgentRoster() });

  return json({ error: "Route introuvable." }, 404);
};
