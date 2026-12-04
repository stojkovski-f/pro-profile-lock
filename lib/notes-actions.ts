"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/session";

export type NoteFormState = { error?: string; ok?: boolean } | null;

export async function saveNote(_prev: NoteFormState, formData: FormData): Promise<NoteFormState> {
  await requireAdmin();

  const id = text(formData.get("id"));
  const title = text(formData.get("title"));
  const date = text(formData.get("date"));
  const body = typeof formData.get("body") === "string" ? String(formData.get("body")).trim() : "";

  if (!title || !date || !body) return { error: "A note needs a title, a date, and text." };
  if (title.length > 160) return { error: "Keep the title to 160 characters or fewer." };
  if (body.length > 20000) return { error: "Keep the note to 20,000 characters or fewer." };
  if (!isDate(date)) return { error: "Enter a valid date." };

  if (id) {
    const existing = await prisma.note.findUnique({ where: { id } });
    if (!existing) return { error: "That note is no longer available." };
    await prisma.note.update({ where: { id }, data: { title, date, body } });
    revalidatePath("/");
    revalidatePath("/admin/notes");
    return { ok: true };
  }

  const slug = await uniqueSlug(title);
  const created = await prisma.note.create({ data: { slug, title, date, body } });
  revalidatePath("/");
  revalidatePath("/admin/notes");
  redirect(`/admin/notes?note=${created.id}`);
}

export async function deleteNote(formData: FormData) {
  await requireAdmin();
  const id = text(formData.get("id"));
  if (id) {
    await prisma.note.delete({ where: { id } }).catch(() => null);
  }
  revalidatePath("/");
  revalidatePath("/admin/notes");
  redirect("/admin/notes");
}

async function uniqueSlug(title: string) {
  const base = slugify(title);
  let slug = base;
  let n = 2;
  while (await prisma.note.findUnique({ where: { slug } })) {
    slug = `${base}-${n}`;
    n += 1;
    if (n > 50) return `${base}-${Date.now()}`;
  }
  return slug;
}

function slugify(title: string) {
  const base = title
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
  return base || "note";
}

function isDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}

function text(value: FormDataEntryValue | null) {
  return typeof value === "string" ? value.trim() : "";
}
