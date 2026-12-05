import "server-only";

import { z } from "zod";

/**
 * Server-only environment variables.
 *
 * NEVER prefix secrets with `NEXT_PUBLIC_` — that inlines them into the
 * browser bundle. Everything here is only readable on the server, and the
 * `server-only` import makes the build fail if a Client Component imports it.
 *
 * Validation is LAZY (on first use, at request time), not at import time:
 * `next build` imports server modules to collect route config, and the build
 * must not need production secrets. A missing variable still fails loudly the
 * first time the backend is called.
 */
const schema = z.object({
  /** Base URL of the core-banking API, without the /api/v1 prefix. */
  BACKEND_URL: z.url(),
  /** Sent as `x-api-key` on every backend request. */
  BACKEND_API_KEY: z.string().min(1),
});

type ServerEnv = z.infer<typeof schema>;

let cached: ServerEnv | undefined;

export function getEnv(): ServerEnv {
  if (cached) return cached;
  const parsed = schema.safeParse(process.env);
  if (!parsed.success) {
    throw new Error(
      `Invalid server environment variables (set them in .env.local, or in your host's project settings):\n${z.prettifyError(parsed.error)}`,
    );
  }
  cached = parsed.data;
  return cached;
}

export const isProduction = process.env.NODE_ENV === "production";

/**
 * Demo deployments (e.g. a preview on Vercel with no backend yet).
 * Set DEMO_MODE=true ONLY on a private demo project: anyone can sign in with any details.
 * Remove it as soon as the real backend is connected.
 */
export const demoMode = process.env.DEMO_MODE === "true";

/**
 * Sign-in without the backend. Allowed in local development (AUTH_MOCK=true)
 * or when a deployment explicitly opts in with DEMO_MODE=true.
 */
export const authMockEnabled = (process.env.AUTH_MOCK === "true" && !isProduction) || demoMode;
