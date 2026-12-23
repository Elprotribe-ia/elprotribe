export type AgentDomain =
  | "orchestration"
  | "architecture"
  | "frontend"
  | "backend"
  | "database"
  | "debugging"
  | "security"
  | "testing"
  | "research"
  | "creative"
  | "automation";

export type AgentDefinition = {
  id: AgentDomain;
  name: string;
  description: string;
  capabilities: string[];
};

export const agentRegistry: AgentDefinition[] = [
  { id: "orchestration", name: "Orchestrateur", description: "Analyse la demande et répartit le travail entre les agents.", capabilities: ["analyse", "planification", "coordination"] },
  { id: "architecture", name: "Architecte logiciel", description: "Conçoit les structures techniques et les contrats entre modules.", capabilities: ["architecture", "conception", "documentation"] },
  { id: "frontend", name: "Agent Frontend", description: "Conçoit les interfaces et les interactions web.", capabilities: ["react", "typescript", "interface"] },
  { id: "backend", name: "Agent Backend", description: "Conçoit les API, services et traitements serveur.", capabilities: ["api", "services", "intégrations"] },
  { id: "database", name: "Agent Base de données", description: "Modélise les données et leurs accès.", capabilities: ["modélisation", "requêtes", "migrations"] },
  { id: "debugging", name: "Agent Débogage", description: "Aide à diagnostiquer les erreurs et leurs causes.", capabilities: ["diagnostic", "analyse de logs", "correction"] },
  { id: "security", name: "Agent Sécurité", description: "Évalue les risques et les contrôles de sécurité.", capabilities: ["revue", "permissions", "protection des secrets"] },
  { id: "testing", name: "Agent Tests", description: "Définit les tests et critères de validation.", capabilities: ["tests", "qualité", "validation"] },
  { id: "research", name: "Agent Recherche", description: "Structure la recherche et compare les solutions.", capabilities: ["recherche", "comparaison", "synthèse"] },
  { id: "creative", name: "Agent Créatif", description: "Travaille sur les concepts, contenus et directions visuelles.", capabilities: ["idéation", "contenu", "direction artistique"] },
  { id: "automation", name: "Agent Automatisation", description: "Conçoit des workflows contrôlés et traçables.", capabilities: ["workflows", "déclencheurs", "suivi"] },
];

export function findAgent(id: AgentDomain) {
  return agentRegistry.find((agent) => agent.id === id);
}
