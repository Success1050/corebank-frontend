"use client";

import Link from "next/link";
import { useActionState, useState } from "react";

import { FormField } from "@/components/shared/form-field";
import { SubmitButton } from "@/components/shared/submit-button";
import type { AccountType } from "@/types/auth";

import { loginAction, verify2FAAction } from "../actions";
import { initialAuthState } from "../schemas";

type LoginFormProps = {
  accountType?: AccountType;
  next?: string;
};

/** Figma "Login" button: grey + disabled until the form is complete, brand orange when ready. */
const loginButton =
  "h-9 w-full rounded-lg text-sm leading-5 font-medium disabled:opacity-100 disabled:bg-muted disabled:text-disabled";

/**
 * Figma "Tenant Bank Login" form, wired to the secure Server Actions.
 * Remounting (via `key`) resets the action state when the 2FA step expires.
 */
export function LoginForm(props: LoginFormProps) {
  const [attempt, setAttempt] = useState(0);
  const [notice, setNotice] = useState<string>();

  return (
    <CredentialsStep
      key={attempt}
      {...props}
      notice={notice}
      onRestart={(message) => {
        setNotice(message);
        setAttempt((n) => n + 1);
      }}
    />
  );
}

function CredentialsStep({
  accountType = "agent",
  next,
  notice,
  onRestart,
}: LoginFormProps & { notice?: string; onRestart: (message?: string) => void }) {
  const [state, login, pending] = useActionState(loginAction, initialAuthState);
  const [complete, setComplete] = useState(false);

  if (state.status === "requires2FA") {
    return <OtpStep next={next} intro={state.message} onRestart={onRestart} />;
  }

  const isStaff = accountType === "staff";
  const switchHref = `/login?${new URLSearchParams({ ...(isStaff ? {} : { as: "staff" }), ...(next ? { next } : {}) })}`;
  const message = state.message ?? notice;

  return (
    <div className="flex flex-col gap-6">
      <Link
        href={switchHref}
        replace
        className="flex h-9 items-center justify-center rounded-lg border border-[#c6c9ce] bg-card p-2 text-sm leading-5 font-medium text-mid outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring/50"
      >
        {isStaff ? "Login as an Institution" : "Login as a Staff"}
      </Link>
      <hr className="border-[#e3e4e6]" />

      <div className="flex flex-col gap-8">
        <header className="space-y-1 text-center">
          <h1 className="text-2xl leading-8 font-medium text-deep">Welcome Back</h1>
          <p className="text-base leading-6 text-soft">
            Please enter your Institution code, Username and Password
            {isStaff && <span className="sr-only"> (staff login)</span>}
          </p>
        </header>

        <form
          action={login}
          noValidate
          onInput={(e) => setComplete(e.currentTarget.checkValidity())}
          className="flex flex-col gap-8"
        >
          <input type="hidden" name="accountType" value={accountType} />
          <input type="hidden" name="next" value={next ?? ""} />

          <div className="flex flex-col gap-3">
            <div className="flex flex-col gap-4">
              <FormField
                label="Institution Code"
                name="institutionCode"
                placeholder="e.g NG-8478473738"
                autoComplete="organization"
                required
                errors={state.fieldErrors?.institutionCode}
              />
              <FormField
                label="Username"
                name="username"
                placeholder="e.g vsonbank"
                autoComplete="username"
                autoCapitalize="none"
                spellCheck={false}
                required
                errors={state.fieldErrors?.username}
              />
              <FormField
                label="Password"
                name="password"
                type="password"
                placeholder="Password"
                autoComplete="current-password"
                required
                errors={state.fieldErrors?.password}
              />
            </div>
            <Link
              href="/forgot-password"
              className="self-end rounded-sm text-sm leading-5 font-medium text-mid underline outline-none hover:text-deep focus-visible:ring-2 focus-visible:ring-ring/50"
            >
              Forgot Password?
            </Link>
          </div>

          {message && <FormMessage>{message}</FormMessage>}

          <SubmitButton pending={pending} pendingText="Logging in…" disabled={!complete} className={loginButton}>
            Login
          </SubmitButton>
        </form>
      </div>
    </div>
  );
}

function OtpStep({
  next,
  intro,
  onRestart,
}: {
  next?: string;
  intro?: string;
  onRestart: (message?: string) => void;
}) {
  const [state, verify, pending] = useActionState(
    async (prev: typeof initialAuthState, formData: FormData) => {
      const result = await verify2FAAction(prev, formData);
      if (result.status === "error") onRestart(result.message);
      return result;
    },
    initialAuthState,
  );
  const [complete, setComplete] = useState(false);

  return (
    <div className="flex flex-col gap-8">
      <header className="space-y-1 text-center">
        <h1 className="text-2xl leading-8 font-medium text-deep">Verify it&apos;s you</h1>
        <p className="text-base leading-6 text-soft">{intro ?? "Enter the 6-digit code sent to your email."}</p>
      </header>
      <form
        action={verify}
        onInput={(e) => setComplete(e.currentTarget.checkValidity())}
        className="flex flex-col gap-8"
      >
        <input type="hidden" name="next" value={next ?? ""} />
        <FormField
          label="Verification code"
          name="otp"
          inputMode="numeric"
          autoComplete="one-time-code"
          pattern="\d{6}"
          maxLength={6}
          placeholder="6-digit code"
          required
          errors={state.fieldErrors?.otp}
        />
        {state.message && <FormMessage>{state.message}</FormMessage>}
        <SubmitButton pending={pending} pendingText="Verifying…" disabled={!complete} className={loginButton}>
          Verify
        </SubmitButton>
      </form>
    </div>
  );
}

function FormMessage({ children }: { children: React.ReactNode }) {
  return (
    <p role="alert" className="rounded-lg bg-danger-lighter px-3 py-2 text-sm text-danger">
      {children}
    </p>
  );
}
