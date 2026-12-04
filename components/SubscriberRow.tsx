"use client";

import { useActionState } from "react";
import type { Interest } from "@prisma/client";
import { INTERESTS } from "@/lib/interest";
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
  interest: Interest | "";
  status: "blocked" | "allowed";
}) {
  const [state, action, pending] = useActionState<AdminFormState, FormData>(updateSubscriber, null);

  return (
    <form action={action} className="grid gap-x-3 gap-y-2 border-b border-line py-6 sm:grid-cols-[1.1fr_1.3fr_0.8fr_auto] sm:items-end">
      <input type="hidden" name="id" value={id} />
      <p className="text-sm text-ink sm:col-start-1 sm:row-start-1">{email}</p>
      <div className="space-y-1 sm:col-start-1 sm:row-start-2">
        <label htmlFor={`name-${id}`} className="text-xs uppercase tracking-wide text-muted">
          Name
        </label>
        <input id={`name-${id}`} name="name" defaultValue={name} maxLength={120} className={fieldClass} />
      </div>
      <div className="space-y-1 sm:col-start-2 sm:row-start-2">
        <label htmlFor={`interest-${id}`} className="text-xs uppercase tracking-wide text-muted">
          Interest
        </label>
        <select id={`interest-${id}`} name="interest" defaultValue={interest} className={fieldClass}>
          <option value="">No interest</option>
          {INTERESTS.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
      </div>
      <div className="space-y-1 sm:col-start-3 sm:row-start-2">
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
        className="bg-accent px-4 py-2 text-sm text-white hover:bg-accent-deep disabled:opacity-60 sm:col-start-4 sm:row-start-2"
      >
        {pending ? "Saving…" : "Save"}
      </button>
      {state?.error ? (
        <p className="text-sm text-accent sm:col-span-4 sm:row-start-3" role="alert">
          {state.error}
        </p>
      ) : null}
      {state?.ok ? (
        <p className="text-sm text-muted sm:col-span-4 sm:row-start-3" role="status">
          Saved.
        </p>
      ) : null}
    </form>
  );
}
