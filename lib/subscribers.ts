"use server";

import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { consumeLoginToken, issueLoginLink } from "@/lib/access";
import { prisma } from "@/lib/db";
import { sendAcceptanceEmail, sendApprovalRequest } from "@/lib/email";
import { parseInterest } from "@/lib/interest";
import {
  clearAdminSession,
  clearVisitorSession,
  requireAdmin,
  sessionSecretReady,
  setAdminSession,
  setVisitorSession,
} from "@/lib/session";
import { hashToken, loginExpiry, newToken, safeEqual } from "@/lib/tokens";

export type ConnectState =
  | { kind: "sent" }
  | { kind: "login_sent" }
  | { kind: "pending" }
  | { kind: "error"; message: string }
  | null;

export type UnlockState =
  | { kind: "unknown"; email: string }
  | { kind: "login_sent" }
  | { kind: "pending" }
  | { kind: "error"; message: string }
  | null;

export type AdminFormState = { error?: string; ok?: boolean } | null;

function parseEmail(value: FormDataEntryValue | null) {
  if (typeof value !== "string") return null;
  const email = value.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 190) return null;
  return email;
}

function parseName(value: FormDataEntryValue | null) {
  if (typeof value !== "string") return null;
  const name = value.trim();
  if (!name) return null;
  if (name.length > 120) {
    throw new Error("Name must be 120 characters or fewer.");
  }
  return name;
}

export async function unlock(_prev: UnlockState, formData: FormData): Promise<UnlockState> {
  const email = parseEmail(formData.get("email"));
  if (!email) {
    return { kind: "error", message: "Enter a valid email address." };
  }

  const existing = await prisma.subscriber.findUnique({ where: { email } });
  if (!existing) {
    return { kind: "unknown", email };
  }

  return respondToExisting(existing.id, existing.email, existing.status);
}

export async function connect(_prev: ConnectState, formData: FormData): Promise<ConnectState> {
  const email = parseEmail(formData.get("email"));
  if (!email) {
    return { kind: "error", message: "Enter a valid email address." };
  }

  let name: string | null;
  let interest: ReturnType<typeof parseInterest>;
  try {
    name = parseName(formData.get("name"));
    interest = parseInterest(formData.get("interest"));
  } catch (error) {
    return {
      kind: "error",
      message: error instanceof Error ? error.message : "Check the form and try again.",
    };
  }

  const existing = await prisma.subscriber.findUnique({ where: { email } });
  if (existing) {
    return respondToExisting(existing.id, existing.email, existing.status);
  }

  const approvalToken = newToken();
  let createdId: string;
  try {
    const created = await prisma.subscriber.create({
      data: {
        email,
        name,
        interest,
        status: "blocked",
        approvalTokenHash: hashToken(approvalToken),
      },
    });
    createdId = created.id;
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      const raced = await prisma.subscriber.findUnique({ where: { email } });
      if (raced) return respondToExisting(raced.id, raced.email, raced.status);
    }
    return { kind: "error", message: "The request could not be saved. Try again in a moment." };
  }

  try {
    await sendApprovalRequest({ email, name, interest, approvalToken });
  } catch (error) {
    await prisma.subscriber.delete({ where: { id: createdId } }).catch(() => undefined);
    const message = error instanceof Error ? error.message : "The request email could not be sent.";
    return { kind: "error", message };
  }

  return { kind: "sent" };
}

async function respondToExisting(
  id: string,
  email: string,
  status: "blocked" | "allowed",
): Promise<{ kind: "login_sent" } | { kind: "pending" } | { kind: "error"; message: string }> {
  if (status === "blocked") {
    return { kind: "pending" };
  }

  try {
    await issueLoginLink(id, email, "signin");
  } catch (error) {
    const message = error instanceof Error ? error.message : "The login email could not be sent.";
    return { kind: "error", message };
  }

  return { kind: "login_sent" };
}

export async function signInWithToken(formData: FormData) {
  const token = String(formData.get("token") ?? "");
  if (!token) redirect("/?notice=invalid");
  if (!sessionSecretReady()) {
    redirect(`/auth/verify?token=${encodeURIComponent(token)}&error=config`);
  }

  const subscriber = await consumeLoginToken(token);
  if (!subscriber) redirect("/?notice=invalid");
  await setVisitorSession(subscriber.id);
  redirect("/");
}

export async function signOut() {
  await clearVisitorSession();
  redirect("/");
}

export async function adminLogin(_prev: AdminFormState, formData: FormData): Promise<AdminFormState> {
  const password = String(formData.get("password") ?? "");
  const expected = process.env.ADMIN_PASSWORD ?? "";
  if (!expected || !safeEqual(password, expected)) {
    return { error: "That password is not correct." };
  }
  await setAdminSession();
  redirect("/admin");
}

export async function adminSignOut() {
  await clearAdminSession();
  redirect("/admin/login");
}

export async function updateSubscriber(
  _prev: AdminFormState,
  formData: FormData,
): Promise<AdminFormState> {
  await requireAdmin();

  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");
  if (status !== "blocked" && status !== "allowed") {
    return { error: "Choose blocked or allowed." };
  }

  let name: string | null;
  let interest: ReturnType<typeof parseInterest>;
  try {
    name = parseName(formData.get("name"));
    interest = parseInterest(formData.get("interest"));
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Check the name and interest and try again." };
  }

  const current = await prisma.subscriber.findUnique({ where: { id } });
  if (!current) return { error: "That person is no longer on the list." };

  if (status === "blocked") {
    await prisma.subscriber.update({
      where: { id },
      data: {
        name,
        interest,
        status: "blocked",
        loginTokenHash: null,
        loginTokenExpiresAt: null,
      },
    });
    revalidatePath("/admin");
    return { ok: true };
  }

  if (current.status === "blocked") {
    const token = newToken();
    await prisma.subscriber.update({
      where: { id },
      data: {
        name,
        interest,
        status: "allowed",
        loginTokenHash: hashToken(token),
        loginTokenExpiresAt: loginExpiry(),
      },
    });
    try {
      await sendAcceptanceEmail(current.email, token);
    } catch (error) {
      revalidatePath("/admin");
      return {
        error:
          error instanceof Error
            ? `Saved as allowed, but the acceptance email could not be sent. ${error.message}`
            : "Saved as allowed, but the acceptance email could not be sent.",
      };
    }
    revalidatePath("/admin");
    return { ok: true };
  }

  await prisma.subscriber.update({ where: { id }, data: { name, interest } });
  revalidatePath("/admin");
  return { ok: true };
}
