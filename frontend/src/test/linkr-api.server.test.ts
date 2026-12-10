import { afterEach, expect, it, vi } from "vitest";
import { handleLinkrApi } from "@/lib/linkr-api.server";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

it("forwards a Linkr request using the runtime binding and preserves the API status", async () => {
  vi.stubEnv("LINKR_BACKEND_URL", "https://backend.example");
  const upstream = vi
    .fn<typeof fetch>()
    .mockResolvedValue(
      Response.json({ detail: "Invalid payload" }, { status: 422 }),
    );
  vi.stubGlobal("fetch", upstream);
  const body = JSON.stringify({ message: "Private note" });
  const request = new Request("https://linkr.example/api/create-link/", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body,
  });

  const response = await handleLinkrApi(request);

  expect(upstream).toHaveBeenCalledOnce();
  const [target, options] = upstream.mock.calls[0]!;
  expect(String(target)).toBe("https://backend.example/create-link/");
  expect(options?.method).toBe("POST");
  expect(new Headers(options?.headers).get("content-type")).toBe(
    "application/json",
  );
  expect(await new Response(options?.body).text()).toBe(body);
  expect(response?.status).toBe(422);
  expect(response?.headers.get("cache-control")).toBe("no-store");
  expect(await response?.json()).toEqual({ detail: "Invalid payload" });
});

it("leaves app pages to TanStack and limits which requests reach FastAPI", async () => {
  const upstream = vi.fn();
  vi.stubGlobal("fetch", upstream);

  expect(
    await handleLinkrApi(new Request("https://linkr.example/s/link-id")),
  ).toBeUndefined();
  expect(
    (await handleLinkrApi(new Request("https://linkr.example/api/docs")))
      ?.status,
  ).toBe(404);
  const response = await handleLinkrApi(
    new Request("https://linkr.example/api/create-link/"),
  );
  expect(response?.status).toBe(405);
  expect(response?.headers.get("allow")).toBe("POST");
  expect(upstream).not.toHaveBeenCalled();
});
