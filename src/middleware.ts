import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const INSTANCE_ROLE = process.env.INSTANCE_ROLE || "app";

// Routes that require authentication
const PROTECTED_PATTERNS = [
  "/portal",
  "/api/obra",
  "/api/chat/sessions",
  "/api/admin",
  "/api/insights",
];

// Routes blocked on landing instance
const LANDING_BLOCKED = [
  "/portal",
  "/sign-in",
  "/api/admin",
  "/api/obra",
];

function matchesAny(pathname: string, patterns: string[]): boolean {
  return patterns.some(
    (p) => pathname === p || pathname.startsWith(p + "/")
  );
}

function hasSessionCookie(request: NextRequest): boolean {
  // Auth.js v5 uses these cookie names
  return !!(
    request.cookies.get("authjs.session-token") ||
    request.cookies.get("__Secure-authjs.session-token")
  );
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Landing instance: block portal/admin routes
  if (INSTANCE_ROLE === "landing") {
    if (matchesAny(pathname, LANDING_BLOCKED)) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    return NextResponse.next();
  }

  // App instance: redirect root to sign-in or portal
  if (INSTANCE_ROLE === "app" && pathname === "/") {
    if (hasSessionCookie(request)) {
      return NextResponse.redirect(new URL("/portal", request.url));
    }
    return NextResponse.redirect(new URL("/sign-in", request.url));
  }

  // App instance: protect authenticated routes (cookie check only; server validates JWT)
  // Internal API key bypasses auth for trusted proxies (e.g., PILLAR Workshop)
  if (matchesAny(pathname, PROTECTED_PATTERNS)) {
    const internalKey = request.headers.get("x-internal-key");
    const expectedKey = process.env.INTERNAL_API_KEY;
    if (expectedKey && internalKey === expectedKey) {
      return NextResponse.next();
    }
    if (!hasSessionCookie(request)) {
      if (pathname.startsWith("/api/")) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }
      return NextResponse.redirect(new URL("/sign-in", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",
    "/portal/:path*",
    "/sign-in",
    "/api/obra/:path*",
    "/api/chat/sessions/:path*",
    "/api/admin/:path*",
    "/api/insights/:path*",
  ],
};
