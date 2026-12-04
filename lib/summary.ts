import { prisma } from "@/lib/db";

export type ProfileSummaryContent = {
  eyebrow: string;
  name: string;
  welcome: string;
  summary: string;
  keywords: string[];
};

export const defaultSummary: ProfileSummaryContent = {
  eyebrow: "Polymer chemistry · Materials innovation",
  name: "Tiziana Fuoco",
  welcome: "Welcome to my professional blog and profile.",
  summary:
    "I'm a chemist and PhD working at the intersection of polymer science, plastics and material performance. I explore practical ways to make commercial materials work better while reducing their environmental impact.",
  keywords: ["Polymer science", "Industrial applications", "Circular materials"],
};

export async function getSummary(): Promise<ProfileSummaryContent> {
  const row = await prisma.profileSummary.findUnique({ where: { id: "profile" } });
  if (!row) return defaultSummary;
  return {
    eyebrow: row.eyebrow,
    name: row.name,
    welcome: row.welcome,
    summary: row.summary,
    keywords: row.keywords,
  };
}
