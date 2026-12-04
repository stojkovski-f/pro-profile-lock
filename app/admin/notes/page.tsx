import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AdminNav } from "@/components/AdminNav";
import { NoteEditor } from "@/components/NoteEditor";
import { getNote, getNotes } from "@/lib/notes";
import { isAdmin } from "@/lib/session";

export default function AdminNotesPage({
  searchParams,
}: {
  searchParams: Promise<{ note?: string }>;
}) {
  return (
    <Suspense fallback={<main className="mx-auto w-full max-w-4xl px-6 py-16 text-sm text-muted">Loading…</main>}>
      <NotesPage searchParams={searchParams} />
    </Suspense>
  );
}

async function NotesPage({ searchParams }: { searchParams: Promise<{ note?: string }> }) {
  if (!(await isAdmin())) redirect("/admin/login");
  const query = await searchParams;
  const selectedId = typeof query.note === "string" ? query.note : "";
  const editing = selectedId === "new" || selectedId.length > 0;
  const note = selectedId && selectedId !== "new" ? await getNote(selectedId) : null;
  const notes = await getNotes();

  return (
    <main className="mx-auto w-full max-w-4xl px-6 py-16">
      <AdminNav current="notes" />
      <div className="mt-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-4xl">Notes</h1>
          <p className="mt-2 max-w-prose text-sm leading-6 text-muted">
            Create and edit the notes on the profile. Newer dates appear first.
          </p>
        </div>
        {selectedId === "new" ? null : (
          <Link href="/admin/notes?note=new" className="bg-accent px-4 py-2 text-sm text-white hover:bg-accent-deep">
            New note
          </Link>
        )}
      </div>

      {editing ? (
        <div className="mt-8">
          <Link href="/admin/notes" className="text-sm text-muted underline-offset-4 hover:underline">
            &larr; All notes
          </Link>
          {selectedId !== "new" && !note ? (
            <p className="mt-6 text-sm text-accent">That note is not available.</p>
          ) : (
            <NoteEditor note={note} />
          )}
        </div>
      ) : notes.length === 0 ? (
        <p className="mt-12 text-sm text-muted">No notes yet.</p>
      ) : (
        <ul className="mt-8 divide-y divide-line border-y border-line">
          {notes.map((item) => (
            <li key={item.id}>
              <Link href={`/admin/notes?note=${item.id}`} className="block py-5">
                <p className="text-xs tracking-[0.14em] text-muted uppercase">{formatDate(item.date)}</p>
                <h2 className="mt-1 font-serif text-2xl">{item.title}</h2>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));
}
