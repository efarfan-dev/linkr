import { afterEach, expect, it, vi } from "vitest";
import { createLink, expireMessage, revealMessage, validatePassword } from "@/lib/linkr-api";

afterEach(() => vi.unstubAllGlobals());

it("uses the returned slug as the identifier for every subsequent API", async () => {
  const fetchMock = vi.fn()
    .mockResolvedValueOnce({ ok: true, json: async () => ({ slug: "returned-link-id" }) })
    .mockResolvedValueOnce({ ok: true, json: async () => ({ message: "Private note", password: "protected" }) })
    .mockResolvedValueOnce({ ok: true, json: async () => ({ success: true }) })
    .mockResolvedValueOnce({ ok: true, json: async () => ({ success: true }) });
  vi.stubGlobal("fetch", fetchMock);

  const { slug } = await createLink({ message: "Private note", expiration: "n/a" });
  expect(slug).toBe("returned-link-id");
  await revealMessage(slug);
  await validatePassword(slug, "test-passphrase");
  await expireMessage(slug);

  expect(fetchMock).toHaveBeenNthCalledWith(2, expect.stringContaining("/reveal-message/returned-link-id"), expect.any(Object));
  expect(fetchMock).toHaveBeenNthCalledWith(3, expect.stringContaining("/validate-password/returned-link-id"), expect.objectContaining({
    method: "POST", body: JSON.stringify({ password: "test-passphrase" }),
  }));
  expect(fetchMock).toHaveBeenNthCalledWith(4, expect.stringContaining("/expire-message/returned-link-id"), expect.objectContaining({ method: "POST" }));
});