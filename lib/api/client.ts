import { ApiError, type ApiErrorBody } from "@/types/api";

/**
 * Browser-side API client. Talks ONLY to our own Next.js server
 * (`/api/proxy/*`), never directly to the core-banking backend — so no
 * secrets are needed (or visible) in the browser.
 *
 * Use it inside TanStack Query `queryFn` / `mutationFn`.
 */
type Query = Record<string, string | number | boolean | undefined | null>;

async function request<T>(
  method: string,
  path: string,
  { body, query, signal }: { body?: unknown; query?: Query; signal?: AbortSignal } = {},
): Promise<T> {
  const url = new URL(`/api/proxy/${path.replace(/^\/+/, "")}`, window.location.origin);
  for (const [key, value] of Object.entries(query ?? {})) {
    if (value !== undefined && value !== null) url.searchParams.set(key, String(value));
  }

  const isForm = body instanceof FormData;
  const res = await fetch(url, {
    method,
    signal,
    headers: body && !isForm ? { "Content-Type": "application/json" } : undefined,
    body: body === undefined ? undefined : isForm ? body : JSON.stringify(body),
  });

  if (res.status === 401) {
    // Full reload on purpose: wipes all cached client data of the expired session.
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.assign(`/login?next=${encodeURIComponent(window.location.pathname)}`);
  }

  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const err = data as ApiErrorBody | null;
    throw new ApiError(err?.message ?? res.statusText, res.status);
  }
  return data as T;
}

export const api = {
  get: <T>(path: string, opts?: { query?: Query; signal?: AbortSignal }) =>
    request<T>("GET", path, opts),
  post: <T>(path: string, body?: unknown) => request<T>("POST", path, { body }),
  put: <T>(path: string, body?: unknown) => request<T>("PUT", path, { body }),
  patch: <T>(path: string, body?: unknown) => request<T>("PATCH", path, { body }),
  delete: <T>(path: string) => request<T>("DELETE", path),
};
