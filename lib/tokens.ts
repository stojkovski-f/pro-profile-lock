import { createHash, randomBytes, timingSafeEqual } from "crypto";

export function newToken() {
  return randomBytes(32).toString("base64url");
}

export function hashToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

export function safeEqual(a: string, b: string) {
  const left = createHash("sha256").update(a).digest();
  const right = createHash("sha256").update(b).digest();
  return timingSafeEqual(left, right);
}

export function loginExpiry() {
  return new Date(Date.now() + 24 * 60 * 60 * 1000);
}
