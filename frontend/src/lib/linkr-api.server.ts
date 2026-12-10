const routes = [
  { path: /^\/create-link\/$/, method: "POST" },
  { path: /^\/reveal-message\/[^/]+$/, method: "GET" },
  { path: /^\/validate-password\/[^/]+$/, method: "POST" },
  { path: /^\/expire-message\/[^/]+$/, method: "POST" },
];

const responseHeaders = { "cache-control": "no-store" };

export async function handleLinkrApi(
  request: Request,
): Promise<Response | undefined> {
  const { pathname, search } = new URL(request.url);
  if (pathname !== "/api" && !pathname.startsWith("/api/")) return;

  const path = pathname.slice("/api".length);
  const route = routes.find((route) => route.path.test(path));
  if (!route) {
    return Response.json(
      { detail: "Not found" },
      { status: 404, headers: responseHeaders },
    );
  }
  if (request.method !== route.method) {
    return Response.json(
      { detail: "Method not allowed" },
      { status: 405, headers: { ...responseHeaders, allow: route.method } },
    );
  }

  const baseUrl =
    process.env["LINKR_BACKEND_URL"] ??
    (process.env["VERCEL"] ? undefined : import.meta.env["VITE_LINKR_API_URL"]);
  if (!baseUrl) {
    return Response.json(
      { detail: "Linkr backend is unavailable" },
      { status: 503, headers: responseHeaders },
    );
  }

  try {
    const target = new URL(
      path.slice(1),
      baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`,
    );
    target.search = search;
    const headers = new Headers();
    const contentType = request.headers.get("content-type");
    if (contentType) headers.set("content-type", contentType);

    const response = await fetch(target, {
      method: request.method,
      headers,
      body: request.body === null ? null : await request.arrayBuffer(),
      redirect: "error",
      signal: request.signal,
    });
    const outgoingHeaders = new Headers(responseHeaders);
    const responseType = response.headers.get("content-type");
    if (responseType) outgoingHeaders.set("content-type", responseType);

    return new Response(response.body, {
      status: response.status,
      headers: outgoingHeaders,
    });
  } catch {
    return Response.json(
      { detail: "Linkr backend request failed" },
      { status: 502, headers: responseHeaders },
    );
  }
}
