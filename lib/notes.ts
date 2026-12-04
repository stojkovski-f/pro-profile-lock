import { prisma } from "@/lib/db";

export type NoteItem = {
  id: string;
  slug: string;
  date: string;
  title: string;
  body: string;
};

export async function getNotes(): Promise<NoteItem[]> {
  const rows = await prisma.note.findMany({
    orderBy: [{ date: "desc" }, { createdAt: "desc" }],
  });
  return rows.map((row) => ({
    id: row.id,
    slug: row.slug,
    date: row.date,
    title: row.title,
    body: row.body,
  }));
}

export async function getNote(id: string) {
  const row = await prisma.note.findUnique({ where: { id } });
  if (!row) return null;
  return {
    id: row.id,
    slug: row.slug,
    date: row.date,
    title: row.title,
    body: row.body,
  };
}
