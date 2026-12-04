import Link from "next/link";
import type { NoteItem } from "@/lib/notes";
import type { ResumeItem } from "@/lib/resume";
import { signOut } from "@/lib/subscribers";
import { ScrollToProfile } from "@/components/ScrollToProfile";

const tabs = [
  { id: "resume", label: "Resume" },
  { id: "notes", label: "Notes" },
  { id: "documents", label: "Documents" },
] as const;

type TabId = (typeof tabs)[number]["id"];

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));
}

export function ProfileLibrary({
  tab,
  note,
  experience,
  education,
  notes,
}: {
  tab: string;
  note?: string;
  experience: ResumeItem[];
  education: ResumeItem[];
  notes: NoteItem[];
}) {
  const active: TabId = tabs.some((item) => item.id === tab) ? (tab as TabId) : "resume";
  const selected = active === "notes" && note ? notes.find((item) => item.slug === note) : undefined;

  return (
    <section id="profile-sections" className="mt-16 scroll-mt-4">
      <ScrollToProfile marker={`${active}:${note ?? ""}`} />
      <div className="flex flex-wrap items-end justify-between gap-4 border-t border-line pt-6">
        <nav className="flex gap-6" aria-label="Profile sections">
          {tabs.map((item) => {
            const selectedTab = item.id === active;
            return (
              <Link
                key={item.id}
                href={item.id === "resume" ? "/" : `/?tab=${item.id}`}
                scroll={false}
                className={`border-b-2 pb-2 text-sm tracking-wide ${
                  selectedTab ? "border-forest text-forest" : "border-transparent text-muted hover:text-ink"
                }`}
                aria-current={selectedTab ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <form action={signOut}>
          <button type="submit" className="text-sm text-muted underline-offset-4 hover:underline">
            Sign out
          </button>
        </form>
      </div>

      {active === "resume" ? <Resume experience={experience} education={education} /> : null}
      {active === "notes" ? <Notes notes={notes} selected={selected} missing={Boolean(note) && !selected} /> : null}
      {active === "documents" ? <Documents /> : null}
    </section>
  );
}

function Resume({ experience, education }: { experience: ResumeItem[]; education: ResumeItem[] }) {
  return (
    <div className="mt-10">
      <h2 className="font-serif text-3xl">Experience</h2>
      <ol className="mt-6 border-l border-line">
        {experience.map((item) => (
          <li key={item.id} className="relative pb-8 pl-6 last:pb-0">
            <span className="absolute top-1.5 -left-1 h-2 w-2 rounded-full bg-accent" />
            <p className="text-xs tracking-[0.14em] text-muted uppercase">{item.years}</p>
            <h3 className="mt-1 font-serif text-xl">{item.title}</h3>
            {item.detail ? <p className="mt-2 text-sm leading-6 text-ink/85">{item.detail}</p> : null}
          </li>
        ))}
      </ol>

      <h2 className="mt-12 font-serif text-3xl">Education</h2>
      <ol className="mt-6 space-y-6">
        {education.map((item) => (
          <li key={item.id}>
            <p className="text-xs tracking-[0.14em] text-muted uppercase">{item.years}</p>
            <h3 className="mt-1 font-serif text-xl">{item.title}</h3>
            {item.detail ? <p className="mt-2 text-sm leading-6 text-ink/85">{item.detail}</p> : null}
          </li>
        ))}
      </ol>
    </div>
  );
}

function Notes({
  notes,
  selected,
  missing,
}: {
  notes: NoteItem[];
  selected?: NoteItem;
  missing: boolean;
}) {
  if (selected) {
    return (
      <article className="mt-10">
        <Link href="/?tab=notes" scroll={false} className="text-sm text-muted underline-offset-4 hover:underline">
        &larr; Back to Notes List
        </Link>
        <p className="mt-6 text-xs tracking-[0.14em] text-muted uppercase">{formatDate(selected.date)}</p>
        <h2 className="mt-2 font-serif text-3xl">{selected.title}</h2>
        {selected.body
          .split(/\n\s*\n/)
          .map((paragraph) => paragraph.trim())
          .filter(Boolean)
          .map((paragraph) => (
            <p key={paragraph.slice(0, 48)} className="mt-4 leading-7 text-ink/90">
              {paragraph}
            </p>
          ))}
      </article>
    );
  }

  return (
    <div className="mt-10">
      <h2 className="font-serif text-3xl">Notes</h2>
      {missing ? <p className="mt-4 text-sm text-accent">That note is not available.</p> : null}
      <ul className="mt-6 divide-y divide-line border-y border-line">
        {notes.map((article) => (
          <li key={article.slug}>
            <Link href={`/?tab=notes&note=${article.slug}`} scroll={false} className="block py-5">
              <p className="text-xs tracking-[0.14em] text-muted uppercase">{formatDate(article.date)}</p>
              <h3 className="mt-1 font-serif text-2xl text-ink">{article.title}</h3>
              <p className="mt-2 line-clamp-2 text-sm leading-6 text-ink/80">{article.body.split("\n\n")[0]}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Documents() {
  return (
    <div className="mt-10">
      <h2 className="font-serif text-3xl">Documents</h2>
      <ul className="mt-6 divide-y divide-line border-y border-line">
        <li className="flex items-center justify-between gap-4 py-5">
          <div>
            <p className="font-serif text-xl">Blank document</p>
            <p className="mt-1 text-sm text-muted">PDF</p>
          </div>
          <a
            href="/documents/blank.pdf"
            download="tiziana-fuoco-document.pdf"
            className="shrink-0 border border-line px-4 py-2 text-sm text-forest hover:border-forest"
          >
            Download
          </a>
        </li>
      </ul>
    </div>
  );
}
