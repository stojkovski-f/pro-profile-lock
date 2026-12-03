import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { prisma } from "@/lib/db";

const VISITOR_COOKIE = "profile_session";
const ADMIN_COOKIE = "admin_session";
const THIRTY_DAYS = 60 * 60 * 24 * 30;
const FOURTEEN_DAYS = 60 * 60 * 24 * 14;

function secret() {
  const value = process.env.SESSION_SECRET;
  if (!value) {
    throw new Error("SESSION_SECRET is not set.");
  }
  return new TextEncoder().encode(value);
}

function cookieOptions(maxAge: number) {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge,
  };
}

async function sign(payload: Record<string, string>, expiration: string) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(expiration)
    .sign(secret());
}

export function sessionSecretReady() {
  return Boolean(process.env.SESSION_SECRET?.trim());
}

export async function setVisitorSession(subscriberId: string) {
  const token = await sign({ sub: subscriberId, role: "visitor" }, "30d");
  const jar = await cookies();
  jar.set(VISITOR_COOKIE, token, cookieOptions(THIRTY_DAYS));
}

export async function clearVisitorSession() {
  const jar = await cookies();
  jar.delete(VISITOR_COOKIE);
}

export async function getVisitor() {
  const jar = await cookies();
  const token = jar.get(VISITOR_COOKIE)?.value;
  if (!token) return null;

  try {
    const { payload } = await jwtVerify(token, secret());
    if (payload.role !== "visitor" || typeof payload.sub !== "string") return null;
    const subscriber = await prisma.subscriber.findUnique({
      where: { id: payload.sub },
    });
    if (!subscriber || subscriber.status !== "allowed") {
      return null;
    }
    return subscriber;
  } catch {
    return null;
  }
}

export async function setAdminSession() {
  const token = await sign({ role: "admin" }, "14d");
  const jar = await cookies();
  jar.set(ADMIN_COOKIE, token, cookieOptions(FOURTEEN_DAYS));
}

export async function clearAdminSession() {
  const jar = await cookies();
  jar.delete(ADMIN_COOKIE);
}

export async function isAdmin() {
  const jar = await cookies();
  const token = jar.get(ADMIN_COOKIE)?.value;
  if (!token) return false;
  try {
    const { payload } = await jwtVerify(token, secret());
    return payload.role === "admin";
  } catch {
    return false;
  }
}

export async function requireAdmin() {
  if (!(await isAdmin())) {
    throw new Error("Sign in required.");
  }
}
