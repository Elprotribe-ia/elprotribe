import { agentRegistry, type AgentDomain } from "./agents";

export type TaskPlan = {
  primaryAgent: AgentDomain;
  supportingAgents: AgentDomain[];
  rationale: string;
};

const rules: Array<{ agent: AgentDomain; terms: string[] }> = [
  { agent: "architecture", terms: ["architecture", "structure", "conception", "design technique"] },
  { agent: "frontend", terms: ["interface", "react", "css", "frontend", "page", "composant"] },
  { agent: "backend", terms: ["api", "backend", "serveur", "worker", "endpoint"] },
  { agent: "database", terms: ["base de données", "database", "sql", "d1", "migration"] },
  { agent: "debugging", terms: ["erreur", "bug", "debug", "ne fonctionne", "corriger"] },
  { agent: "security", terms: ["sécurité", "authentification", "permission", "secret", "vulnérabilité"] },
  { agent: "testing", terms: ["test", "validation", "qualité", "coverage"] },
  { agent: "research", terms: ["recherche", "comparer", "documentation", "étude"] },
  { agent: "creative", terms: ["logo", "visuel", "créatif", "contenu", "branding"] },
  { agent: "automation", terms: ["automatisation", "workflow", "planifier", "déclencheur"] },
];

export function planTask(input: string): TaskPlan {
  const normalized = input.toLocaleLowerCase("fr");
  const matches = rules
    .filter((rule) => rule.terms.some((term) => normalized.includes(term)))
    .map((rule) => rule.agent);

  const primaryAgent = matches[0] ?? "orchestration";
  const supportingAgents = [...new Set(matches.slice(1))];

  return {
    primaryAgent,
    supportingAgents,
    rationale: matches.length
      ? "Routage préliminaire par mots-clés ; l'orchestrateur IA devra confirmer le plan."
      : "La demande nécessite une analyse par l'orchestrateur central.",
  };
}

export function getAgentRoster() {
  return agentRegistry.map(({ id, name, capabilities }) => ({ id, name, capabilities }));
}
