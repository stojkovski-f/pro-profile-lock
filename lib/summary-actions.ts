"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/session";

export type SummaryFormState = { error?: string; ok?: boolean } | null;

export async function saveSummary(_prev: SummaryFormState, formData: FormData): Promise<SummaryFormState> {
  await requireAdmin();

  const eyebrow = text(formData.get("eyebrow"));
  const name = text(formData.get("name"));
  const welcome = text(formData.get("welcome"));
  const summary = text(formData.get("summary"));

  if (!eyebrow || !name || !welcome || !summary) {
    return { error: "The titles and summary need text." };
  }
  if (eyebrow.length > 120) return { error: "Keep the small title to 120 characters or fewer." };
  if (name.length > 80) return { error: "Keep the name to 80 characters or fewer." };
  if (welcome.length > 180) return { error: "Keep the welcome title to 180 characters or fewer." };
  if (summary.length > 2000) return { error: "Keep the summary to 2000 characters or fewer." };

  let keywords: string[];
  try {
    keywords = parseKeywords(formData.get("keywords"));
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Check the keywords and try again." };
  }

  const data = { eyebrow, name, welcome, summary, keywords };
  await prisma.profileSummary.upsert({
    where: { id: "profile" },
    update: data,
    create: { id: "profile", ...data },
  });

  revalidatePath("/");
  revalidatePath("/admin/summary");
  return { ok: true };
}

function parseKeywords(value: FormDataEntryValue | null) {
  let parsed: unknown;
  try {
    parsed = JSON.parse(typeof value === "string" ? value : "");
  } catch {
    throw new Error("Could not read the keywords.");
  }
  if (!Array.isArray(parsed)) throw new Error("Could not read the keywords.");
  if (parsed.length > 12) throw new Error("Keep keywords to 12 or fewer.");

  const keywords: string[] = [];
  for (const item of parsed) {
    const keyword = text(item);
    if (!keyword) continue;
    if (keyword.length > 40) throw new Error("Keep each keyword to 40 characters or fewer.");
    keywords.push(keyword);
  }
  return keywords;
}

function text(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}
