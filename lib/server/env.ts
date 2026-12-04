import "server-only";

import { z } from "zod";

/**
 * Server-only environment variables.
 *
 * NEVER prefix secrets with `NEXT_PUBLIC_` — that inlines them into the
 * browser bundle. Everything here is only readable on the server, and the
 * `server-only` import makes the build fail if a Client Component imports it.
 */
const schema = z.object({
  /** Base URL of the core-banking API, without the /api/v1 prefix. */
  BACKEND_URL: z.url(),
  /** Sent as `x-api-key` on every backend request. */
  BACKEND_API_KEY: z.string().min(1),
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),
  /** DEV ONLY: "true" lets any email/password sign in without the backend. */
  AUTH_MOCK: z.enum(["true", "false"]).default("false"),
});

const parsed = schema.safeParse(process.env);

if (!parsed.success) {
  throw new Error(
    `Invalid server environment variables:\n${z.prettifyError(parsed.error)}`,
  );
}

export const env = parsed.data;
export const isProduction = env.NODE_ENV === "production";

/** Mock login is never honoured in production builds. */
export const authMockEnabled = env.AUTH_MOCK === "true" && !isProduction;
