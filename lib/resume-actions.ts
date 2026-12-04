"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/session";

export type ResumeFormState = { error?: string; ok?: boolean } | null;

type Draft = { years: string; title: string; detail: string };

export async function saveResume(_prev: ResumeFormState, formData: FormData): Promise<ResumeFormState> {
  await requireAdmin();

  let experience: Draft[];
  let education: Draft[];
  try {
    experience = parseEntries(formData.get("experience"), "experience");
    education = parseEntries(formData.get("education"), "education");
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Check the resume and try again." };
  }

  const data = [
    ...experience.map((item, position) => ({ kind: "experience" as const, ...item, position })),
    ...education.map((item, position) => ({ kind: "education" as const, ...item, position })),
  ];

  await prisma.$transaction(async (tx) => {
    await tx.resumeEntry.deleteMany();
    if (data.length > 0) await tx.resumeEntry.createMany({ data });
  });

  revalidatePath("/");
  revalidatePath("/admin/resume");
  return { ok: true };
}

function parseEntries(value: FormDataEntryValue | null, kind: "experience" | "education"): Draft[] {
  let parsed: unknown;
  try {
    parsed = JSON.parse(typeof value === "string" ? value : "");
  } catch {
    throw new Error("Could not read the resume.");
  }
  if (!Array.isArray(parsed)) throw new Error("Could not read the resume.");
  if (parsed.length > 30) {
    throw new Error(`Keep ${kind} to 30 entries or fewer.`);
  }

  const entries: Draft[] = [];
  for (const item of parsed) {
    if (!item || typeof item !== "object") throw new Error("Could not read the resume.");
    const record = item as Record<string, unknown>;
    const years = text(record.years);
    const title = text(record.title);
    const detail = text(record.detail);
    if (!years && !title && !detail) continue;
    if (!years || !title) {
      throw new Error(
        kind === "experience"
          ? "Each experience entry needs years and a title."
          : "Each education entry needs a degree and a subject.",
      );
    }
    if (years.length > 80) throw new Error("Keep the years or degree line to 80 characters or fewer.");
    if (title.length > 160) throw new Error("Keep titles to 160 characters or fewer.");
    if (detail.length > 2000) throw new Error("Keep descriptions to 2000 characters or fewer.");
    entries.push({ years, title, detail });
  }
  return entries;
}

function text(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}
