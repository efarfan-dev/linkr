import { afterEach, describe, expect, it, vi } from "vitest";
import { createLink } from "@/lib/linkr-api";
import { EXPIRY_OPTIONS, type Expiry } from "@/lib/linkr";

afterEach(() => vi.unstubAllGlobals());

describe("Create-link expiration payload", () => {
  it.each([
    ["instant", "n/a", 0],
    ["10s", "10 seconds", 10_000],
    ["1h", "1 hour", 3_600_000],
    ["24h", "24 hours", 86_400_000],
    ["7d", "7 days", 604_800_000],
  ] as const)("sends the required value for %s", async (value: Expiry, expected, ms) => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ slug: "test-link" }) });
    vi.stubGlobal("fetch", fetchMock);
    const option = EXPIRY_OPTIONS.find((item) => item.value === value);
    expect(option).toBeDefined();
    if (!option) throw new Error(`Missing expiration option: ${value}`);

    await createLink({ message: "Private note", expiration: option.expiration, password: null });

    expect(fetchMock).toHaveBeenCalledWith(expect.stringContaining("/create-link/"), expect.objectContaining({
      method: "POST",
      body: JSON.stringify({ message: "Private note", expiration: expected, password: null }),
    }));
    expect(option.ms).toBe(ms);
  });
});