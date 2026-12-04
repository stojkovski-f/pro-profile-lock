"use client";

import { useActionState, useState } from "react";
import { saveResume, type ResumeFormState } from "@/lib/resume-actions";
import type { ResumeItem } from "@/lib/resume";

type Draft = ResumeItem;

const fieldClass =
  "w-full border border-line bg-white px-3 py-2 text-sm text-ink outline-none focus:border-accent";

export function ResumeEditor({
  experience,
  education,
}: {
  experience: ResumeItem[];
  education: ResumeItem[];
}) {
  const [experienceRows, setExperienceRows] = useState<Draft[]>(experience);
  const [educationRows, setEducationRows] = useState<Draft[]>(education);
  const [state, action, pending] = useActionState<ResumeFormState, FormData>(saveResume, null);

  return (
    <form action={action} className="mt-10 space-y-12">
      <input type="hidden" name="experience" value={JSON.stringify(experienceRows)} />
      <input type="hidden" name="education" value={JSON.stringify(educationRows)} />
      <EntryList
        heading="Experience"
        yearLabel="Years"
        titleLabel="Title"
        rows={experienceRows}
        onChange={setExperienceRows}
      />
      <EntryList
        heading="Education"
        yearLabel="Degree"
        titleLabel="Subject"
        rows={educationRows}
        onChange={setEducationRows}
      />
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={pending}
          className="bg-accent px-5 py-2.5 text-sm tracking-wide text-white hover:bg-accent-deep disabled:opacity-60"
        >
          {pending ? "Saving…" : "Save resume"}
        </button>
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

function EntryList({
  heading,
  yearLabel,
  titleLabel,
  rows,
  onChange,
}: {
  heading: string;
  yearLabel: string;
  titleLabel: string;
  rows: Draft[];
  onChange: (rows: Draft[]) => void;
}) {
  function update(index: number, patch: Partial<Draft>) {
    onChange(rows.map((row, i) => (i === index ? { ...row, ...patch } : row)));
  }

  function move(index: number, direction: -1 | 1) {
    const next = index + direction;
    if (next < 0 || next >= rows.length) return;
    const copy = [...rows];
    const [item] = copy.splice(index, 1);
    copy.splice(next, 0, item);
    onChange(copy);
  }

  return (
    <section>
      <h2 className="font-serif text-3xl">{heading}</h2>
      <div className="mt-6 space-y-6">
        {rows.map((row, index) => (
          <div key={row.id} className="space-y-3 border border-line bg-white px-4 py-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1">
                <label htmlFor={`${row.id}-years`} className="text-xs tracking-wide text-muted uppercase">
                  {yearLabel}
                </label>
                <input
                  id={`${row.id}-years`}
                  value={row.years}
                  maxLength={80}
                  onChange={(event) => update(index, { years: event.target.value })}
                  className={fieldClass}
                />
              </div>
              <div className="space-y-1">
                <label htmlFor={`${row.id}-title`} className="text-xs tracking-wide text-muted uppercase">
                  {titleLabel}
                </label>
                <input
                  id={`${row.id}-title`}
                  value={row.title}
                  maxLength={160}
                  onChange={(event) => update(index, { title: event.target.value })}
                  className={fieldClass}
                />
              </div>
            </div>
            <div className="space-y-1">
              <label htmlFor={`${row.id}-detail`} className="text-xs tracking-wide text-muted uppercase">
                Description
              </label>
              <textarea
                id={`${row.id}-detail`}
                value={row.detail}
                maxLength={2000}
                rows={4}
                onChange={(event) => update(index, { detail: event.target.value })}
                className={fieldClass}
              />
            </div>
            <div className="flex flex-wrap gap-4 text-sm">
              <button
                type="button"
                onClick={() => move(index, -1)}
                disabled={index === 0}
                className="text-muted underline-offset-4 hover:underline disabled:opacity-40"
              >
                Move up
              </button>
              <button
                type="button"
                onClick={() => move(index, 1)}
                disabled={index === rows.length - 1}
                className="text-muted underline-offset-4 hover:underline disabled:opacity-40"
              >
                Move down
              </button>
              <button
                type="button"
                onClick={() => onChange(rows.filter((_, i) => i !== index))}
                className="text-accent underline-offset-4 hover:underline"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={() => onChange([...rows, { id: crypto.randomUUID(), years: "", title: "", detail: "" }])}
        className="mt-4 text-sm text-forest underline-offset-4 hover:underline"
      >
        Add {heading.toLowerCase()}
      </button>
    </section>
  );
}
