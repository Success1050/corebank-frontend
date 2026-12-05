"use server";

import { redirect } from "next/navigation";
import { z } from "zod";

import { backendFetch } from "@/lib/server/backend";
import { authMockEnabled } from "@/lib/server/env";
import {
  clearPending2FA,
  clearSession,
  getPending2FA,
  setPending2FA,
  setSession,
} from "@/lib/server/session";
import type { AccountType, SessionUser } from "@/types/auth";
import { ApiError } from "@/types/api";

import { type AuthFormState, type LoginInput, loginSchema, otpSchema } from "./schemas";

type LoginResponse = {
  token?: string;
  requires2FA?: boolean;
  agentId?: string;
  staffId?: string;
  message?: string;
  userAccount?: {
    id: string;
    email: string;
    profile?: { firstName?: string; lastName?: string } | null;
  };
};

/**
 * Server Actions run on the server: the API key is attached there and the JWT
 * is stored in an httpOnly cookie. The browser only gets back `AuthFormState`
 * — never the token.
 */
export async function loginAction(
  _prev: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const parsed = loginSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { status: "error", fieldErrors: z.flattenError(parsed.error).fieldErrors };
  }
  const { accountType, username } = parsed.data;

  // DEV ONLY: no backend yet — accept any credentials (see AUTH_MOCK in lib/server/env.ts).
  if (authMockEnabled) {
    await setSession({
      token: "mock-token",
      user: { id: "mock-user", email: username, name: username.split("@")[0], accountType },
    });
    redirect(safeNext(formData.get("next")));
  }

  let res: LoginResponse;
  try {
    res = await backendFetch<LoginResponse>(`auth/login/${accountType}`, {
      method: "POST",
      auth: false,
      body: toBackendLoginBody(parsed.data),
    });
  } catch (error) {
    return { status: "error", message: toMessage(error) };
  }

  if (res.requires2FA) {
    const id = res.agentId ?? res.staffId;
    if (!id) return { status: "error", message: "Unable to start 2FA" };
    await setPending2FA({ id, accountType });
    return { status: "requires2FA", message: res.message };
  }

  await startSession(res, accountType);
  redirect(safeNext(formData.get("next")));
}

export async function verify2FAAction(
  _prev: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const parsed = otpSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { status: "requires2FA", fieldErrors: z.flattenError(parsed.error).fieldErrors };
  }

  const pending = await getPending2FA();
  if (!pending) {
    return { status: "error", message: "Your login session expired. Please sign in again." };
  }

  const idField = pending.accountType === "staff" ? "staffId" : "agentId";
  let res: LoginResponse;
  try {
    res = await backendFetch<LoginResponse>(
      `auth/login/${pending.accountType}/verify-2fa`,
      { method: "POST", auth: false, body: { [idField]: pending.id, otp: parsed.data.otp } },
    );
  } catch (error) {
    return { status: "requires2FA", message: toMessage(error) };
  }

  await clearPending2FA();
  await startSession(res, pending.accountType);
  redirect(safeNext(formData.get("next")));
}

export async function logoutAction() {
  await clearSession();
  redirect("/login");
}

/* ------------------------------------------------------------------ */

async function startSession(res: LoginResponse, accountType: AccountType) {
  if (!res.token || !res.userAccount) {
    throw new Error("Login response did not include a token");
  }
  const { id, email, profile } = res.userAccount;
  const name = [profile?.firstName, profile?.lastName].filter(Boolean).join(" ");
  const user: SessionUser = { id, email, name: name || email, accountType };
  await setSession({ token: res.token, user });
}

/**
 * Maps the Figma login form to the backend's LoginDto.
 * TODO(backend): LoginDto currently accepts only { email, password }. Once it
 * supports institution code + username, send them here — nothing else changes.
 */
function toBackendLoginBody({ username, password }: LoginInput) {
  return { email: username, password };
}

/** Only allow same-site relative redirects (prevents open redirects). */
function safeNext(value: FormDataEntryValue | null) {
  const next = typeof value === "string" ? value : "";
  return next.startsWith("/") && !next.startsWith("//") && next !== "/" ? next : "/welcome";
}

function toMessage(error: unknown) {
  if (error instanceof ApiError) return error.message;
  return "Something went wrong. Please try again.";
}
