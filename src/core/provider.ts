export type AIMessage = {
  role: "system" | "user" | "assistant";
  content: string;
};

export type AIRequest = {
  messages: AIMessage[];
  agentId?: string;
  projectId?: string;
};

export type AIResponse = {
  text: string;
  provider: string;
  model: string;
};

/**
 * Le navigateur ne contacte pas directement les fournisseurs IA.
 * L'implémentation future appellera une API serveur qui conserve les secrets.
 */
export interface AIProvider {
  generate(request: AIRequest, signal?: AbortSignal): Promise<AIResponse>;
}

export class ProviderNotConfiguredError extends Error {
  constructor() {
    super("Aucun fournisseur IA n'est encore configuré côté serveur.");
    this.name = "ProviderNotConfiguredError";
  }
}
