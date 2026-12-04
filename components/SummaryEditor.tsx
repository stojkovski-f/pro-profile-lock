"use client";

import { useActionState, useState } from "react";
import { saveSummary, type SummaryFormState } from "@/lib/summary-actions";
import type { ProfileSummaryContent } from "@/lib/summary";

const fieldClass =
  "w-full border border-line bg-white px-3 py-2 text-sm text-ink outline-none focus:border-accent";

export function SummaryEditor({ summary }: { summary: ProfileSummaryContent }) {
  const [keywords, setKeywords] = useState(summary.keywords);
  const [state, action, pending] = useActionState<SummaryFormState, FormData>(saveSummary, null);

  function updateKeyword(index: number, value: string) {
    setKeywords(keywords.map((keyword, i) => (i === index ? value : keyword)));
  }

  function move(index: number, direction: -1 | 1) {
    const next = index + direction;
    if (next < 0 || next >= keywords.length) return;
    const copy = [...keywords];
    const [item] = copy.splice(index, 1);
    copy.splice(next, 0, item);
    setKeywords(copy);
  }

  return (
    <form action={action} className="mt-10 space-y-6">
      <input type="hidden" name="keywords" value={JSON.stringify(keywords)} />
      <Field id="eyebrow" name="eyebrow" label="Small title" defaultValue={summary.eyebrow} maxLength={120} />
      <Field id="name" name="name" label="Name" defaultValue={summary.name} maxLength={80} />
      <Field id="welcome" name="welcome" label="Welcome title" defaultValue={summary.welcome} maxLength={180} />
      <div className="space-y-1">
        <label htmlFor="summary" className="text-xs tracking-wide text-muted uppercase">
          Summary
        </label>
        <textarea
          id="summary"
          name="summary"
          required
          rows={6}
          maxLength={2000}
          defaultValue={summary.summary}
          className={fieldClass}
        />
      </div>
      <section>
        <h2 className="font-serif text-2xl">Keywords</h2>
        <div className="mt-4 space-y-3">
          {keywords.map((keyword, index) => (
            <div key={index} className="flex flex-wrap items-center gap-3">
              <label htmlFor={`keyword-${index}`} className="sr-only">
                Keyword {index + 1}
              </label>
              <input
                id={`keyword-${index}`}
                value={keyword}
                maxLength={40}
                onChange={(event) => updateKeyword(index, event.target.value)}
                className={`${fieldClass} min-w-0 flex-1`}
              />
              <button
                type="button"
                onClick={() => move(index, -1)}
                disabled={index === 0}
                className="text-sm text-muted underline-offset-4 hover:underline disabled:opacity-40"
              >
                Move up
              </button>
              <button
                type="button"
                onClick={() => move(index, 1)}
                disabled={index === keywords.length - 1}
                className="text-sm text-muted underline-offset-4 hover:underline disabled:opacity-40"
              >
                Move down
              </button>
              <button
                type="button"
                onClick={() => setKeywords(keywords.filter((_, i) => i !== index))}
                className="text-sm text-accent underline-offset-4 hover:underline"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setKeywords([...keywords, ""])}
          disabled={keywords.length >= 12}
          className="mt-4 text-sm text-forest underline-offset-4 hover:underline disabled:opacity-40"
        >
          Add keyword
        </button>
      </section>
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={pending}
          className="bg-accent px-5 py-2.5 text-sm tracking-wide text-white hover:bg-accent-deep disabled:opacity-60"
        >
          {pending ? "Saving…" : "Save summary"}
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

function Field({
  id,
  name,
  label,
  defaultValue,
  maxLength,
}: {
  id: string;
  name: string;
  label: string;
  defaultValue: string;
  maxLength: number;
}) {
  return (
    <div className="space-y-1">
      <label htmlFor={id} className="text-xs tracking-wide text-muted uppercase">
        {label}
      </label>
      <input id={id} name={name} required defaultValue={defaultValue} maxLength={maxLength} className={fieldClass} />
    </div>
  );
}
