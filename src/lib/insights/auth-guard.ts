import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";

const ALLOWED_ROLES = ["admin", "member"];

/**
 * Verifies the current user has admin or member role.
 * Returns the session if authorized, or a 403 NextResponse if not.
 */
export async function requireInsightsAccess() {
  const session = await auth();

  if (!session?.user) {
    return {
      authorized: false as const,
      response: NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      ),
    };
  }

  const role = (session.user as { role?: string }).role;
  if (!role || !ALLOWED_ROLES.includes(role)) {
    return {
      authorized: false as const,
      response: NextResponse.json(
        { error: "Forbidden: insufficient role" },
        { status: 403 }
      ),
    };
  }

  return { authorized: true as const, session };
}
