import { NextResponse } from "next/server";
import { getSession, type AdminSession } from "./auth";

type AuthResult = { session: AdminSession; response?: never } | { session?: never; response: NextResponse };

/** Guards admin API routes with the signed session cookie. */
export async function requireAdmin(): Promise<AuthResult> {
  const session = await getSession();
  if (!session) {
    return { response: NextResponse.json({ error: "Unauthorized" }, { status: 401 }) };
  }
  return { session };
}
