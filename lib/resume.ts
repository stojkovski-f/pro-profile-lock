import { prisma } from "@/lib/db";

export type ResumeItem = {
  id: string;
  years: string;
  title: string;
  detail: string;
};

export async function getResume() {
  const rows = await prisma.resumeEntry.findMany({
    orderBy: [{ position: "asc" }, { createdAt: "asc" }],
  });

  const toItem = (row: (typeof rows)[number]): ResumeItem => ({
    id: row.id,
    years: row.years,
    title: row.title,
    detail: row.detail,
  });

  return {
    experience: rows.filter((row) => row.kind === "experience").map(toItem),
    education: rows.filter((row) => row.kind === "education").map(toItem),
  };
}
