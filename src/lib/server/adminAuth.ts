import { createHash, createHmac, timingSafeEqual } from "crypto";
import { NextRequest, NextResponse } from "next/server";

export const ADMIN_COOKIE_NAME = "youfo_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7;
const DEFAULT_ADMIN_USER = "saz";
const DEFAULT_ADMIN_PASS_SHA256 = "302ad20d4d1e404877b52a397bb35e527c863bd667b08ef2b2f5955d4aa702b2";

function getSecret(): string {
  if (process.env.ADMIN_SESSION_SECRET && process.env.ADMIN_SESSION_SECRET.length >= 16) {
    return process.env.ADMIN_SESSION_SECRET;
  }
  const seed = `${process.env.ADMIN_USERNAME || DEFAULT_ADMIN_USER}:${process.env.ADMIN_PASSWORD || DEFAULT_ADMIN_PASS_SHA256}:${process.env.GROQ_API_KEY || "youfo-local-secret"}`;
  return createHash("sha256").update(seed).digest("hex");
}

function sha256Hex(value: string): string {
  return createHash("sha256").update(value).digest("hex");
}

function safeEqualHex(a: string, b: string): boolean {
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

export function getAdminUsername(): string {
  return (process.env.ADMIN_USERNAME || DEFAULT_ADMIN_USER).trim();
}

export function verifyAdminCredentials(username: string, password: string): boolean {
  const u = username.trim().toLowerCase();
  const expectedUser = getAdminUsername().toLowerCase();
  if (!safeEqualHex(sha256Hex(u), sha256Hex(expectedUser))) {
    return false;
  }
  const expectedPassHash = process.env.ADMIN_PASSWORD
    ? sha256Hex(process.env.ADMIN_PASSWORD)
    : DEFAULT_ADMIN_PASS_SHA256;
  return safeEqualHex(sha256Hex(password), expectedPassHash);
}

interface AdminSessionPayload {
  sub: string;
  role: "admin";
  exp: number;
}

function signPayload(payloadB64: string): string {
  return createHmac("sha256", getSecret()).update(payloadB64).digest("base64url");
}

export function createAdminToken(username: string): string {
  const payload: AdminSessionPayload = {
    sub: username,
    role: "admin",
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
  };
  const payloadB64 = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const signature = signPayload(payloadB64);
  return `${payloadB64}.${signature}`;
}

export function verifyAdminToken(token: string | undefined): AdminSessionPayload | null {
  if (!token || !token.includes(".")) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payloadB64, sig] = parts;
  const expectedSig = signPayload(payloadB64);
  if (!safeEqualHex(sig, expectedSig)) return null;
  try {
    const parsed = JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf8")) as AdminSessionPayload;
    if (parsed.role !== "admin" || !parsed.exp || parsed.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function getAdminSession(req: NextRequest): AdminSessionPayload | null {
  const token = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
  return verifyAdminToken(token);
}

export function requireAdmin(req: NextRequest): NextResponse | null {
  const session = getAdminSession(req);
  if (!session) {
    return NextResponse.json({ ok: false, error: "غير مصرح — يرجى تسجيل دخول الأدمن." }, { status: 401 });
  }
  return null;
}

export function attachAdminCookie(res: NextResponse, username: string): void {
  const token = createAdminToken(username);
  res.cookies.set(ADMIN_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });
}

export function clearAdminCookie(res: NextResponse): void {
  res.cookies.set(ADMIN_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
}
