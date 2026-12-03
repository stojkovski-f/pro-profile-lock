import type { Interest } from "@prisma/client";

export const INTERESTS: { value: Interest; label: string }[] = [
  { value: "plastic_in_industry", label: "Plastic in industry" },
  { value: "science", label: "Science" },
  { value: "recruiter", label: "Recruiter" },
  { value: "industry_manager", label: "Industry manager / executive" },
];

export function interestLabel(value: Interest | null | undefined) {
  return INTERESTS.find((item) => item.value === value)?.label ?? "—";
}

export function parseInterest(value: FormDataEntryValue | null): Interest | null {
  if (typeof value !== "string" || value.trim() === "") return null;
  const match = INTERESTS.find((item) => item.value === value);
  if (!match) {
    throw new Error("Choose one of the listed interests.");
  }
  return match.value;
}
