"use client";

import { useActionState } from "react";
import { deleteNote, saveNote, type NoteFormState } from "@/lib/notes-actions";
import type { NoteItem } from "@/lib/notes";

const fieldClass =
  "w-full border border-line bg-white px-3 py-2 text-sm text-ink outline-none focus:border-accent";

export function NoteEditor({ note }: { note: NoteItem | null }) {
  const [state, action, pending] = useActionState<NoteFormState, FormData>(saveNote, null);

  return (
    <form action={action} className="mt-8 space-y-4">
      {note ? <input type="hidden" name="id" value={note.id} /> : null}
      <div className="space-y-1">
        <label htmlFor="note-title" className="text-xs tracking-wide text-muted uppercase">
          Title
        </label>
        <input
          id="note-title"
          name="title"
          required
          maxLength={160}
          defaultValue={note?.title ?? ""}
          className={fieldClass}
        />
      </div>
      <div className="space-y-1">
        <label htmlFor="note-date" className="text-xs tracking-wide text-muted uppercase">
          Date
        </label>
        <input
          id="note-date"
          name="date"
          type="date"
          required
          defaultValue={note?.date ?? ""}
          className={`${fieldClass} max-w-xs`}
        />
      </div>
      <div className="space-y-1">
        <label htmlFor="note-body" className="text-xs tracking-wide text-muted uppercase">
          Text
        </label>
        <textarea
          id="note-body"
          name="body"
          required
          rows={16}
          maxLength={20000}
          defaultValue={note?.body ?? ""}
          className={fieldClass}
        />
        <p className="text-sm text-muted">Leave a blank line between paragraphs.</p>
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={pending}
          className="bg-accent px-5 py-2.5 text-sm tracking-wide text-white hover:bg-accent-deep disabled:opacity-60"
        >
          {pending ? "Saving…" : "Save note"}
        </button>
        {note ? (
          <button
            type="submit"
            formAction={deleteNote}
            className="text-sm text-accent underline-offset-4 hover:underline"
            onClick={(event) => {
              if (!confirm("Delete this note?")) event.preventDefault();
            }}
          >
            Delete
          </button>
        ) : null}
        {state?.error ? (
          <p className="text-sm text-accent" role="alert">
            {state.error}
          </p>
        ) : null}
        {state?.ok ? (
          <p className="text-sm text-muted" role="status">
            Saved.
          </p>
        ) : null}
      </div>
    </form>
  );
}
