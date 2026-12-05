import { FlaskConical } from "lucide-react";
import type { Metadata } from "next";
import { Suspense } from "react";

import { LoginForm } from "@/features/auth/components/login-form";
import { authMockEnabled } from "@/lib/server/env";

export const metadata: Metadata = { title: "Login" };

export default function LoginPage({ searchParams }: PageProps<"/login">) {
  return (
    <div className="flex flex-col gap-6">
      {authMockEnabled && (
        <p role="note" className="flex items-start gap-2 rounded-lg bg-highlight-lighter px-3 py-2 text-sm leading-5 text-highlight">
          <FlaskConical className="mt-0.5 size-4 shrink-0" aria-hidden />
          Demo mode: no backend is connected, so any details will sign you in. All data shown is sample data.
        </p>
      )}
      {/* searchParams is request data, so it streams behind Suspense */}
      <Suspense fallback={<LoginForm />}>
        {searchParams.then(({ next, as }) => (
          <LoginForm
            key={as === "staff" ? "staff" : "agent"}
            accountType={as === "staff" ? "staff" : "agent"}
            next={typeof next === "string" ? next : undefined}
          />
        ))}
      </Suspense>
    </div>
  );
}
