import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

export const SESSION_COOKIE = "aksharkala_admin";
const MAX_AGE_SECONDS = 60 * 60 * 24 * 7;

export interface AdminSession {
  id: number;
  email: string;
  full_name: string | null;
  role: "super_admin" | "admin" | "viewer";
}

interface TokenPayload extends AdminSession {
  exp: number;
}

function secret(): string {
  return process.env.AUTH_SECRET || "aksharkala-dev-secret-change-me";
}

function base64url(input: Buffer | string): string {
  return Buffer.from(input).toString("base64url");
}

export function signToken(session: AdminSession, maxAge = MAX_AGE_SECONDS): string {
  const payload: TokenPayload = {
    ...session,
    exp: Math.floor(Date.now() / 1000) + maxAge,
  };
  const body = base64url(JSON.stringify(payload));
  const sig = createHmac("sha256", secret()).update(body).digest("base64url");
  return `${body}.${sig}`;
}

export function verifyToken(token: string | undefined | null): AdminSession | null {
  if (!token) return null;
  const [body, sig] = token.split(".");
  if (!body || !sig) return null;

  const expected = createHmac("sha256", secret()).update(body).digest("base64url");
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;

  try {
    const payload = JSON.parse(Buffer.from(body, "base64url").toString()) as TokenPayload;
    if (!payload.exp || payload.exp * 1000 < Date.now()) return null;
    const { exp: _exp, ...session } = payload;
    return session;
  } catch {
    return null;
  }
}

export async function setSessionCookie(session: AdminSession): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, signToken(session), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE_SECONDS,
  });
}

export async function clearSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, "", { path: "/", maxAge: 0 });
}

/** Reads and verifies the admin session from the request cookies. */
export async function getSession(): Promise<AdminSession | null> {
  const cookieStore = await cookies();
  return verifyToken(cookieStore.get(SESSION_COOKIE)?.value);
}
