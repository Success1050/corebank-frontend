import { Code, Rocket, Settings2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const features = [
  { icon: Rocket, label: "Launch Faster" },
  { icon: Code, label: "API First Integration" },
  { icon: Settings2, label: "Efficiency" },
];

/**
 * Figma "Tenant Bank Login": form on the left (with decorative guide lines),
 * brand panel on the right from `lg`. Shared by login / OTP / forgot password.
 */
export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex min-h-dvh bg-card">
      <main className="relative flex min-w-0 flex-1 flex-col overflow-hidden">
        {/* Decorative guide lines (Figma vectors, #E3E4E6) */}
        <div aria-hidden className="pointer-events-none absolute inset-0 hidden sm:block">
          <span className="absolute inset-y-0 left-14 w-px bg-[#e3e4e6]" />
          <span className="absolute inset-x-0 top-11 h-px bg-[#e3e4e6]" />
          <span className="absolute inset-x-0 top-30.5 h-px bg-[#e3e4e6]" />
          <span className="absolute inset-x-0 bottom-31.5 h-px bg-[#e3e4e6]" />
          <span className="absolute inset-x-0 bottom-13 h-px bg-[#e3e4e6]" />
        </div>

        <div className="relative px-6 pt-8 sm:px-14 sm:pt-15.25">
          <Link href="/login" aria-label="Home" className="inline-block sm:-ml-px">
            <Image src="/brand/logo.svg" alt="Moola" width={44} height={40} priority className="h-10 w-11" />
          </Link>
        </div>

        <div className="relative flex flex-1 items-center justify-center px-6 py-12 sm:py-16">
          <div className="w-full max-w-97.25">{children}</div>
        </div>
      </main>

      <aside className="relative hidden w-150.5 shrink-0 flex-col justify-between overflow-hidden bg-primary px-7 pt-19.75 pb-12 text-white lg:flex">
        <div className="flex max-w-136.25 flex-col items-start gap-6">
          <span className="rounded-full bg-[#fa7319] p-2 text-sm leading-4 font-medium uppercase">Core Banking Solution</span>
          <p className="text-[2rem] leading-10 font-medium">
            Modern Core Banking. Built for Speed, Insight, and Compliance.
          </p>
        </div>
        <div className="flex flex-col items-center gap-15">
          <ul className="flex flex-wrap gap-2.75 self-start">
            {features.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-1 rounded-xl bg-[#e96a4b] px-4 py-3 text-base leading-7 font-medium">
                <Icon className="size-6" aria-hidden />
                {label}
              </li>
            ))}
          </ul>
          <p className="text-center text-base leading-6">©2026 Moola Technologies. All Right Reserved</p>
        </div>
      </aside>
    </div>
  );
}
