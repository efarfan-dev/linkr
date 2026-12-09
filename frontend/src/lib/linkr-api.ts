// Client for the Linkr FastAPI backend (see uploaded openapi.json).
export const API_BASE = (import.meta.env["VITE_LINKR_API_URL"] as string | undefined)?.replace(/\/$/, "") ?? "http://127.0.0.1:8000";

async function call<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) },
  });
  if (!res.ok) throw new ApiError(res.status);
  return (await res.json()) as T;
}

export class ApiError extends Error {
  constructor(public status: number) {
    super(`Request failed (${status})`);
  }
}

export type LinkExpiration = "10 seconds" | "1 hour" | "24 hours" | "7 days" | "n/a";

export const createLink = (body: { message: string; expiration: LinkExpiration; password?: string | null }) =>
  call<{ slug: string }>("/create-link/", { method: "POST", body: JSON.stringify(body) });

export const revealMessage = (id: string) =>
  call<{ message: string; password?: string | null }>(`/reveal-message/${encodeURIComponent(id)}`);

export const validatePassword = (id: string, password: string) =>
  call<{ success: boolean }>(`/validate-password/${encodeURIComponent(id)}`, { method: "POST", body: JSON.stringify({ password }) });

export const expireMessage = (id: string) =>
  call<{ success: boolean }>(`/expire-message/${encodeURIComponent(id)}`, { method: "POST" });
