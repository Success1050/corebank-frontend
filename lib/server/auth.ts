import "server-only";

import { redirect } from "next/navigation";

import { getSession } from "@/lib/server/session";
import type { SessionUser } from "@/types/auth";

/**
 * Data Access Layer entry point. Call from Server Components inside a
 * <Suspense> boundary (required with `cacheComponents`).
 *
 * Returns only non-sensitive user info — never the token.
 */
export async function requireUser(): Promise<SessionUser> {
  const session = await getSession();
  if (!session) redirect("/login");
  return session.user;
}
