import { Suspense } from "react";
import { connection } from "next/server";
import { ConnectForm } from "@/components/ConnectForm";
import { ProfileLibrary } from "@/components/ProfileLibrary";
import { getResume } from "@/lib/resume";
import { getVisitor } from "@/lib/session";
import { getSummary, type ProfileSummaryContent } from "@/lib/summary";

export default function Home({ searchParams }: PageProps<"/">) {
  return (
    <main className="mx-auto w-full max-w-2xl px-6 py-16 sm:py-24">
      <Suspense fallback={<p className="text-sm text-muted">Loading…</p>}>
        <HomeContent searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function HomeContent({
  searchParams,
}: {
  searchParams: PageProps<"/">["searchParams"];
}) {
  await connection();
  const [visitor, query, summary] = await Promise.all([
    getVisitor().catch(() => null),
    searchParams,
    getSummary(),
  ]);

  const resume = visitor ? await getResume() : null;

  return (
    <>
      <Header summary={summary} />
      {resume ? (
        <ProfileLibrary
          tab={typeof query.tab === "string" ? query.tab : "resume"}
          note={typeof query.note === "string" ? query.note : undefined}
          experience={resume.experience}
          education={resume.education}
        />
      ) : (
        <section className="mt-12 border-t border-line pt-8">
          <ConnectForm notice={typeof query.notice === "string" ? query.notice : undefined} />
        </section>
      )}
    </>
  );
}

function Header({ summary }: { summary: ProfileSummaryContent }) {
  return (
    <header>
      <p className="text-xs tracking-[0.22em] text-forest/80 uppercase">{summary.eyebrow}</p>
      <h1 className="mt-5 font-serif text-6xl leading-[0.95] tracking-tight text-forest sm:text-7xl">
        {summary.name}
      </h1>
      <div className="mt-8">
        <p className="font-serif text-2xl leading-snug text-ink">{summary.welcome}</p>
        <p className="mt-4 text-lg leading-8 text-ink/90">{summary.summary}</p>
        {summary.keywords.length > 0 ? (
          <ul className="mt-6 flex flex-wrap gap-2">
            {summary.keywords.map((tag, index) => (
              <li key={`${tag}-${index}`} className="border border-line px-3 py-1 text-sm text-muted">
                {tag}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </header>
  );
}
