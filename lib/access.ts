import { prisma } from "@/lib/db";
import { sendAcceptanceEmail, sendSignInEmail } from "@/lib/email";
import { hashToken, loginExpiry, newToken } from "@/lib/tokens";

export async function issueLoginLink(subscriberId: string, email: string, kind: "acceptance" | "signin") {
  const token = newToken();
  await prisma.subscriber.update({
    where: { id: subscriberId },
    data: {
      loginTokenHash: hashToken(token),
      loginTokenExpiresAt: loginExpiry(),
    },
  });

  if (kind === "acceptance") {
    await sendAcceptanceEmail(email, token);
  } else {
    await sendSignInEmail(email, token);
  }
}

export async function approveByToken(rawToken: string) {
  const subscriber = await prisma.subscriber.findUnique({
    where: { approvalTokenHash: hashToken(rawToken) },
  });
  if (!subscriber) return { ok: false as const };

  if (subscriber.status === "allowed") {
    return { ok: true as const, emailFailed: false };
  }

  const token = newToken();
  const updated = await prisma.subscriber.updateMany({
    where: { id: subscriber.id, status: "blocked" },
    data: {
      status: "allowed",
      loginTokenHash: hashToken(token),
      loginTokenExpiresAt: loginExpiry(),
    },
  });

  if (updated.count === 0) {
    return { ok: true as const, emailFailed: false };
  }

  try {
    await sendAcceptanceEmail(subscriber.email, token);
    return { ok: true as const, emailFailed: false };
  } catch {
    return { ok: true as const, emailFailed: true };
  }
}

export async function consumeLoginToken(rawToken: string) {
  const hash = hashToken(rawToken);
  const subscriber = await prisma.subscriber.findFirst({
    where: {
      loginTokenHash: hash,
      loginTokenExpiresAt: { gt: new Date() },
      status: "allowed",
    },
  });
  if (!subscriber) return null;

  const consumed = await prisma.subscriber.updateMany({
    where: { id: subscriber.id, loginTokenHash: hash },
    data: { loginTokenHash: null, loginTokenExpiresAt: null },
  });

  if (consumed.count !== 1) return null;
  return subscriber;
}
