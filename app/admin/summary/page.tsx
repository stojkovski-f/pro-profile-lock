import { Suspense } from "react";
import { redirect } from "next/navigation";
import { AdminNav } from "@/components/AdminNav";
import { SummaryEditor } from "@/components/SummaryEditor";
import { isAdmin } from "@/lib/session";
import { getSummary } from "@/lib/summary";

export default function AdminSummaryPage() {
  return (
    <Suspense fallback={<main className="mx-auto w-full max-w-4xl px-6 py-16 text-sm text-muted">Loading…</main>}>
      <SummaryPage />
    </Suspense>
  );
}

async function SummaryPage() {
  if (!(await isAdmin())) redirect("/admin/login");
  const summary = await getSummary();

  return (
    <main className="mx-auto w-full max-w-4xl px-6 py-16">
      <AdminNav current="summary" />
      <h1 className="mt-10 font-serif text-4xl">Summary</h1>
      <p className="mt-2 max-w-prose text-sm leading-6 text-muted">
        Edit the titles, summary, and keywords at the top of the home page.
      </p>
      <SummaryEditor summary={summary} />
    </main>
  );
}
