import { NextResponse, type NextRequest } from "next/server";

/**
 * Optimistic route protection (runs before rendering, very fast).
 * It only checks that a session cookie exists — the real check happens on the
 * server via `requireUser()` and in the backend itself. Never rely on this alone.
 */
const SESSION_COOKIE = "cb_session"; // keep in sync with lib/server/session.ts
const AUTH_ROUTES = ["/login", "/forgot-password"];
const PUBLIC_ROUTES = [...AUTH_ROUTES];

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const hasSession = request.cookies.has(SESSION_COOKIE);
  const isPublic = PUBLIC_ROUTES.some((r) => pathname === r || pathname.startsWith(`${r}/`));

  if (!hasSession && !isPublic) {
    const url = new URL("/login", request.url);
    url.searchParams.set("next", pathname + search);
    return NextResponse.redirect(url);
  }

  if (hasSession && AUTH_ROUTES.includes(pathname)) {
    return NextResponse.redirect(new URL("/welcome", request.url));
  }

  return NextResponse.next();
}

export const config = {
  // Skip API routes (they do their own auth), static files and images.
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)"],
};
