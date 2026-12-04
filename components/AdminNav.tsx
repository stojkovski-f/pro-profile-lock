import Link from "next/link";
import { adminSignOut } from "@/lib/subscribers";

export function AdminNav({ current }: { current: "subscribers" | "summary" | "resume" | "notes" }) {
  const linkClass = (active: boolean) =>
    `border-b-2 pb-1 text-sm tracking-wide ${active ? "border-forest text-forest" : "border-transparent text-muted hover:text-ink"}`;

  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <nav className="flex gap-6" aria-label="Admin">
        <Link href="/admin" className={linkClass(current === "subscribers")} aria-current={current === "subscribers" ? "page" : undefined}>
          Subscribers
        </Link>
        <Link href="/admin/summary" className={linkClass(current === "summary")} aria-current={current === "summary" ? "page" : undefined}>
          Summary
        </Link>
        <Link href="/admin/resume" className={linkClass(current === "resume")} aria-current={current === "resume" ? "page" : undefined}>
          Resume
        </Link>
        <Link href="/admin/notes" className={linkClass(current === "notes")} aria-current={current === "notes" ? "page" : undefined}>
          Notes
        </Link>
      </nav>
      <form action={adminSignOut}>
        <button type="submit" className="text-sm text-muted underline-offset-4 hover:underline">
          Sign out
        </button>
      </form>
    </div>
  );
}
