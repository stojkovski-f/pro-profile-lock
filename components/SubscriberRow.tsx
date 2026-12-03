"use client";

import { useActionState } from "react";
import { updateSubscriber, type AdminFormState } from "@/lib/subscribers";

const fieldClass =
  "w-full border border-line bg-white px-3 py-2 text-sm text-ink outline-none focus:border-accent";

export function SubscriberRow({
  id,
  email,
  name,
  interest,
  status,
}: {
  id: string;
  email: string;
  name: string;
  interest: string;
  status: "blocked" | "allowed";
}) {
  const [state, action, pending] = useActionState<AdminFormState, FormData>(updateSubscriber, null);

  return (
    <form action={action} className="grid gap-3 border-b border-line py-6 sm:grid-cols-[1.2fr_1fr_0.8fr_auto] sm:items-end">
      <input type="hidden" name="id" value={id} />
      <div className="space-y-1">
        <label htmlFor={`name-${id}`} className="text-xs uppercase tracking-wide text-muted">
          Name
        </label>
        <input id={`name-${id}`} name="name" defaultValue={name} maxLength={120} className={fieldClass} />
        <p className="text-sm text-ink">{email}</p>
      </div>
      <div className="space-y-1">
        <p className="text-xs uppercase tracking-wide text-muted">Interest</p>
        <p className="py-2 text-sm">{interest}</p>
      </div>
      <div className="space-y-1">
        <label htmlFor={`status-${id}`} className="text-xs uppercase tracking-wide text-muted">
          Status
        </label>
        <select id={`status-${id}`} name="status" defaultValue={status} className={fieldClass}>
          <option value="blocked">blocked</option>
          <option value="allowed">allowed</option>
        </select>
      </div>
      <button
        type="submit"
        disabled={pending}
        className="bg-accent px-4 py-2 text-sm text-white hover:bg-accent-deep disabled:opacity-60"
      >
        {pending ? "Saving…" : "Save"}
      </button>
      {state?.error ? (
        <p className="text-sm text-accent sm:col-span-4" role="alert">
          {state.error}
        </p>
      ) : null}
      {state?.ok ? (
        <p className="text-sm text-muted sm:col-span-4" role="status">
          Saved.
        </p>
      ) : null}
    </form>
  );
}
