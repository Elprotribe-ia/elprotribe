export type ApiError = { error: string; code?: string };

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`/api${path}`, {
    ...init,
    headers: { "content-type": "application/json", ...init?.headers },
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = (payload as ApiError).error ?? `Erreur API (${response.status})`;
    throw new Error(message);
  }
  return payload as T;
}

export type HealthStatus = {
  name: string;
  status: "online" | "degraded";
  version: string;
  services: { database: "configured" | "not_configured"; ai: "configured" | "not_configured"; sandbox: "disabled" | "configured" };
};

export const api = {
  health: () => request<HealthStatus>("/health"),
  agents: () => request<{ agents: Array<{ id: string; name: string; capabilities: string[] }> }>("/agents"),
};
