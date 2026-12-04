import { Suspense } from "react";
import { redirect } from "next/navigation";
import { AdminNav } from "@/components/AdminNav";
import { ResumeEditor } from "@/components/ResumeEditor";
import { getResume } from "@/lib/resume";
import { isAdmin } from "@/lib/session";

export default function AdminResumePage() {
  return (
    <Suspense fallback={<main className="mx-auto w-full max-w-4xl px-6 py-16 text-sm text-muted">Loading…</main>}>
      <ResumePage />
    </Suspense>
  );
}

async function ResumePage() {
  if (!(await isAdmin())) redirect("/admin/login");
  const resume = await getResume();

  return (
    <main className="mx-auto w-full max-w-4xl px-6 py-16">
      <AdminNav current="resume" />
      <h1 className="mt-10 font-serif text-4xl">Resume</h1>
      <p className="mt-2 max-w-prose text-sm leading-6 text-muted">
        Edit the experience and education shown on the profile. The order here is the order visitors see.
      </p>
      <ResumeEditor experience={resume.experience} education={resume.education} />
    </main>
  );
}
