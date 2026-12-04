import type { Metadata } from "next";
import { Suspense } from "react";

import { LoginForm } from "@/features/auth/components/login-form";

export const metadata: Metadata = { title: "Login" };

export default function LoginPage({ searchParams }: PageProps<"/login">) {
  return (
    // searchParams is request data, so it streams behind Suspense
    <Suspense fallback={<LoginForm />}>
      {searchParams.then(({ next, as }) => (
        <LoginForm
          key={as === "staff" ? "staff" : "agent"}
          accountType={as === "staff" ? "staff" : "agent"}
          next={typeof next === "string" ? next : undefined}
        />
      ))}
    </Suspense>
  );
}
