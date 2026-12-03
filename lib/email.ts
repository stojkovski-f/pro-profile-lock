import { Resend } from "resend";
import { interestLabel } from "@/lib/interest";
import type { Interest } from "@prisma/client";

function required(name: string) {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(`${name} is not set.`);
  }
  return value;
}

function appUrl() {
  const configured = process.env.APP_URL?.trim();
  const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim() || process.env.VERCEL_URL?.trim();
  const url = configured || (vercelHost ? `https://${vercelHost}` : "");
  if (!url) {
    throw new Error("APP_URL is not set.");
  }
  return url.replace(/\/$/, "");
}

async function send(to: string, subject: string, text: string) {
  const resend = new Resend(required("RESEND_API_KEY"));
  const { error } = await resend.emails.send({
    from: required("EMAIL_FROM"),
    to,
    subject,
    text,
  });
  if (error) {
    throw new Error(error.message);
  }
}

export async function sendApprovalRequest(input: {
  email: string;
  name: string | null;
  interest: Interest | null;
  approvalToken: string;
}) {
  const link = `${appUrl()}/approve/${input.approvalToken}`;
  const text = [
    "Someone asked to connect with you.",
    "",
    `Email: ${input.email}`,
    `Name: ${input.name?.trim() || "Not provided"}`,
    `Interest: ${input.interest ? interestLabel(input.interest) : "Not provided"}`,
    "",
    "Open this link to allow them:",
    link,
    "",
    "After you open it, they receive their own link to the profile.",
  ].join("\n");

  await send(required("TIZIANA_EMAIL"), `Connection request from ${input.email}`, text);
}

export async function sendAcceptanceEmail(email: string, loginToken: string) {
  const link = `${appUrl()}/auth/verify?token=${encodeURIComponent(loginToken)}`;
  const website = "https://tizianafuoco.com";
  const text = [
    "Tiziana has accepted the connection and now you can browse their full profile. You can view it already by following this link:",
    "",
    link,
    "",
    "The link expires in 24 hours. If it expires, just visit " + website + " to request a new one.",
  ].join("\n");

  await send(email, "Tiziana has accepted your connection", text);
}

export async function sendSignInEmail(email: string, loginToken: string) {
  const link = `${appUrl()}/auth/verify?token=${encodeURIComponent(loginToken)}`;
  const text = [
    "Use this link to open Tiziana Fuoco’s profile. It expires in 24 hours and replaces any earlier link.",
    "",
    link,
  ].join("\n");

  await send(email, "Your link to Tiziana Fuoco’s profile", text);
}
