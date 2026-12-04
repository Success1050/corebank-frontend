import type { NextRequest } from "next/server";

import { backendHeaders, backendUrl, extractMessage } from "@/lib/server/backend";
import { clearSession, getSession } from "@/lib/server/session";

/**
 * Backend-for-Frontend gateway.
 *
 * Browser:   GET /api/proxy/wallet/balance        (only the httpOnly cookie)
 * Server:    GET {BACKEND_URL}/api/v1/wallet/balance
 *            + x-api-key + Authorization: Bearer <jwt>
 *
 * The Network tab only ever shows the first request, so the API key and the
 * JWT are never visible in the browser.
 */
async function handler(
  request: NextRequest,
  ctx: RouteContext<"/api/proxy/[...path]">,
) {
  const { path } = await ctx.params;

  if (path.some((segment) => segment === ".." || segment === ".")) {
    return json(400, "Invalid path");
  }

  // CSRF guard: state-changing requests must come from our own origin.
  if (request.method !== "GET" && request.method !== "HEAD") {
    const origin = request.headers.get("origin");
    if (!origin || origin !== request.nextUrl.origin) {
      return json(403, "Forbidden");
    }
  }

  const session = await getSession();
  if (!session) return json(401, "Not authenticated");

  // Forward only what the backend needs — never the browser's cookies.
  const headers = await backendHeaders(true);
  const contentType = request.headers.get("content-type");
  if (contentType) headers.set("Content-Type", contentType);

  const hasBody = !["GET", "HEAD"].includes(request.method);

  let upstream: Response;
  try {
    upstream = await fetch(
      backendUrl(path.map(encodeURIComponent).join("/"), request.nextUrl.search),
      {
        method: request.method,
        headers,
        body: hasBody ? await request.arrayBuffer() : undefined,
        redirect: "error",
        cache: "no-store",
      },
    );
  } catch {
    return json(502, "Upstream service unavailable");
  }

  if (upstream.status === 401) {
    await clearSession();
  }

  if (!upstream.ok) {
    const data = await upstream.json().catch(() => null);
    return json(upstream.status, extractMessage(data) ?? upstream.statusText);
  }

  // Stream the body back, copying only safe response headers.
  const responseHeaders = new Headers();
  for (const name of ["content-type", "content-disposition", "content-length"]) {
    const value = upstream.headers.get(name);
    if (value) responseHeaders.set(name, value);
  }
  return new Response(upstream.body, {
    status: upstream.status,
    headers: responseHeaders,
  });
}

function json(statusCode: number, message: string) {
  return Response.json({ statusCode, message }, { status: statusCode });
}

export {
  handler as GET,
  handler as POST,
  handler as PUT,
  handler as PATCH,
  handler as DELETE,
};
