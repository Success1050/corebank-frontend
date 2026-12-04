import "server-only";

import { cookies } from "next/headers";

import { isProduction } from "@/lib/server/env";
import type { AccountType, SessionUser } from "@/types/auth";

/**
 * The backend JWT lives in an httpOnly cookie:
 *  - JavaScript in the browser cannot read it (XSS can't steal it).
 *  - It is never returned in a response body, so it never shows up in the
 *    Network tab's Preview/Response panes.
 */
export const SESSION_COOKIE = "cb_session";
const PENDING_2FA_COOKIE = "cb_2fa";

const SESSION_MAX_AGE = 60 * 60 * 24 * 7; // matches backend JWT_EXPIRES_IN (7d)
const PENDING_2FA_MAX_AGE = 60 * 10; // backend OTP is valid for 10 minutes

type Session = { token: string; user: SessionUser };
type Pending2FA = { id: string; accountType: AccountType };

const baseCookie = {
  httpOnly: true,
  secure: isProduction,
  sameSite: "lax" as const,
  path: "/",
};

const encode = (value: unknown) =>
  Buffer.from(JSON.stringify(value)).toString("base64url");

function decode<T>(raw: string | undefined): T | null {
  if (!raw) return null;
  try {
    return JSON.parse(Buffer.from(raw, "base64url").toString()) as T;
  } catch {
    return null;
  }
}

export async function getSession(): Promise<Session | null> {
  return decode<Session>((await cookies()).get(SESSION_COOKIE)?.value);
}

export async function setSession(session: Session) {
  (await cookies()).set(SESSION_COOKIE, encode(session), {
    ...baseCookie,
    maxAge: SESSION_MAX_AGE,
  });
}

export async function clearSession() {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
  store.delete(PENDING_2FA_COOKIE);
}

/* ---- 2FA: remember who is mid-login without exposing the id to JS ---- */

export async function setPending2FA(pending: Pending2FA) {
  (await cookies()).set(PENDING_2FA_COOKIE, encode(pending), {
    ...baseCookie,
    maxAge: PENDING_2FA_MAX_AGE,
  });
}

export async function getPending2FA() {
  return decode<Pending2FA>((await cookies()).get(PENDING_2FA_COOKIE)?.value);
}

export async function clearPending2FA() {
  (await cookies()).delete(PENDING_2FA_COOKIE);
}
