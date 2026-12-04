import "server-only";

import { getEnv } from "@/lib/server/env";
import { getSession } from "@/lib/server/session";
import { ApiError } from "@/types/api";

const API_PREFIX = "/api/v1";

type BackendInit = Omit<RequestInit, "body"> & {
  /** Plain objects are JSON-encoded. */
  body?: unknown;
  /** Attach the logged-in user's JWT (default: true). */
  auth?: boolean;
};

/** Builds a URL that can only ever point at the configured backend origin. */
export function backendUrl(path: string, search?: string) {
  const url = new URL(`${API_PREFIX}/${path.replace(/^\/+/, "")}`, getEnv().BACKEND_URL);
  if (search) url.search = search;
  if (url.origin !== new URL(getEnv().BACKEND_URL).origin) {
    throw new ApiError("Invalid backend path", 400);
  }
  return url;
}

/** Headers carrying the secrets. Only ever built on the server. */
export async function backendHeaders(auth = true) {
  const headers = new Headers({
    Accept: "application/json",
    "x-api-key": getEnv().BACKEND_API_KEY,
  });
  if (auth) {
    const session = await getSession();
    if (session) headers.set("Authorization", `Bearer ${session.token}`);
  }
  return headers;
}

/**
 * Call the core-banking API from Server Components, Server Actions and
 * Route Handlers. The API key and JWT are added here, on the server, so they
 * never reach the browser.
 */
export async function backendFetch<T>(
  path: string,
  { body, auth = true, headers, ...init }: BackendInit = {},
): Promise<T> {
  const finalHeaders = await backendHeaders(auth);
  new Headers(headers).forEach((value, key) => finalHeaders.set(key, value));

  let payload: BodyInit | undefined;
  if (body instanceof FormData || typeof body === "string") {
    payload = body;
  } else if (body !== undefined) {
    payload = JSON.stringify(body);
    finalHeaders.set("Content-Type", "application/json");
  }

  const res = await fetch(backendUrl(path), {
    ...init,
    headers: finalHeaders,
    body: payload,
    redirect: "error", // never follow a redirect elsewhere with our credentials
    cache: init.cache ?? "no-store",
  });

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    throw new ApiError(extractMessage(data) ?? res.statusText, res.status);
  }
  return data as T;
}

/** NestJS returns `message` as a string or an array of validation messages. */
export function extractMessage(data: unknown): string | undefined {
  if (!data || typeof data !== "object" || !("message" in data)) return;
  const { message } = data as { message: unknown };
  if (Array.isArray(message)) return message.join(", ");
  if (typeof message === "string") return message;
}
