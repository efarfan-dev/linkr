import type { LinkExpiration } from "./linkr-api";

export type Expiry = "instant" | "10s" | "1h" | "24h" | "7d";

export const EXPIRY_OPTIONS: { value: Expiry; label: string; ms: number; expiration: LinkExpiration }[] = [
  { value: "instant", label: "Instant", ms: 0, expiration: "n/a" },
  { value: "10s", label: "10 seconds", ms: 10_000, expiration: "10 seconds" },
  { value: "1h", label: "1 hour", ms: 3_600_000, expiration: "1 hour" },
  { value: "24h", label: "24 hours", ms: 86_400_000, expiration: "24 hours" },
  { value: "7d", label: "7 days", ms: 604_800_000, expiration: "7 days" },
];

export interface GeneratedLink {
  url: string;
  createdAt: number;
  expiresAt: number;
  expiry: Expiry;
  length: number;
  hasPassword: boolean;
}

const STORAGE_KEY = "linkr:last-generation";

function randomToken(len: number): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";
  const bytes = new Uint8Array(len);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => chars[b % chars.length] ?? "x").join("");
}

/** Simulated link generation — no message leaves the browser. */
export async function simulateGenerate(message: string, expiry: Expiry, hasPassword: boolean): Promise<GeneratedLink> {
  await new Promise((r) => setTimeout(r, 1400));
  const now = Date.now();
  const ms = EXPIRY_OPTIONS.find((o) => o.value === expiry)?.ms ?? 86_400_000;
  return {
    url: `https://linkr.app/s/${randomToken(10)}#${randomToken(22)}`,
    createdAt: now,
    expiresAt: now + ms,
    expiry,
    length: message.length,
    hasPassword,
  };
}

export function loadLast(): GeneratedLink | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as GeneratedLink) : null;
  } catch {
    return null;
  }
}

export function saveLast(link: GeneratedLink) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(link));
}

export function timeAgo(ts: number, now = Date.now()): string {
  const s = Math.max(0, Math.round((now - ts) / 1000));
  if (s < 60) return "just now";
  const m = Math.round(s / 60);
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} h ago`;
  return `${Math.round(h / 24)} d ago`;
}
