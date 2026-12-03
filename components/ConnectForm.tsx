"use client";

import { useActionState } from "react";
import { INTERESTS } from "@/lib/interest";
import { connect, unlock, type ConnectState, type UnlockState } from "@/lib/subscribers";

const fieldClass =
  "w-full border border-line bg-white px-3 py-2.5 text-base text-ink outline-none focus:border-accent";

export function ConnectForm({ notice }: { notice?: string }) {
  const [lookup, lookupAction, lookupPending] = useActionState<UnlockState, FormData>(unlock, null);

  return (
    <div className="space-y-6">
      <p className="flex flex-col items-center gap-3 text-center text-sm tracking-wide text-forest">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-current bg-transparent">
          <LockIcon />
        </span>
        Locked Content
      </p>
      {lookup?.kind === "unknown" ? (
        <RequestForm email={lookup.email} />
      ) : (
        <form action={lookupAction} className="space-y-4">
          <p className="max-w-prose text-sm leading-6 text-muted">
            If you are already a connection, use your email to unlock the content
          </p>
          {notice === "invalid" ? (
            <p className="text-sm text-muted" role="status">
              That sign-in link is invalid or has expired. Enter your email to request a new one.
            </p>
          ) : null}
          {lookup?.kind === "login_sent" ? (
            <p className="text-sm text-ink" role="status">
              An email with a login link has been sent to you.
            </p>
          ) : null}
          {lookup?.kind === "pending" ? (
            <p className="text-sm text-ink" role="status">
              Your connection request is pending. Come back later or contact Tiziana.
            </p>
          ) : null}
          {lookup?.kind === "error" ? (
            <p className="text-sm text-accent" role="alert">
              {lookup.message}
            </p>
          ) : null}
          <div className="flex gap-2">
            <label htmlFor="unlock-email" className="sr-only">
              Email
            </label>
            <input
              id="unlock-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="Email"
              className={`${fieldClass} min-w-0 flex-1`}
            />
            <button
              type="submit"
              disabled={lookupPending}
              className="shrink-0 bg-accent px-5 py-2.5 text-sm tracking-wide text-white transition hover:bg-accent-deep disabled:opacity-60"
            >
              {lookupPending ? "Checking…" : "Unlock"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

function LockIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      className="h-6 w-6"
      aria-hidden="true"
    >
      <rect x="5" y="11" width="14" height="10" rx="1.5" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </svg>
  );
}

function RequestForm({ email }: { email: string }) {
  const [state, action, pending] = useActionState<ConnectState, FormData>(connect, null);

  if (state?.kind === "sent") {
    return (
      <div className="border border-accent/30 bg-white px-6 py-8" role="status">
        <p className="font-serif text-3xl text-accent">Connection request sent!</p>
      </div>
    );
  }

  return (
    <form action={action} className="space-y-4">
      <p className="max-w-prose text-sm leading-6 text-muted">
        Seems like you are not connected yet, but no worries. Just send a connection request and next time
        you can use your email to unlock the content.
      </p>
      {state?.kind === "login_sent" ? (
        <p className="text-sm text-ink" role="status">
          An email with a login link has been sent to you.
        </p>
      ) : null}
      {state?.kind === "pending" ? (
        <p className="text-sm text-ink" role="status">
          Your connection request is pending. Come back later or contact Tiziana.
        </p>
      ) : null}
      {state?.kind === "error" ? (
        <p className="text-sm text-accent" role="alert">
          {state.message}
        </p>
      ) : null}
      <div className="space-y-1">
        <label htmlFor="email" className="text-sm text-muted">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          defaultValue={email}
          className={fieldClass}
        />
      </div>
      <div className="space-y-1">
        <label htmlFor="name" className="text-sm text-muted">
          Name <span className="text-muted/80">(optional)</span>
        </label>
        <input id="name" name="name" type="text" autoComplete="name" maxLength={120} className={fieldClass} />
      </div>
      <div className="space-y-1">
        <label htmlFor="interest" className="text-sm text-muted">
          Who you are <span className="text-muted/80">(optional)</span>
        </label>
        <select id="interest" name="interest" defaultValue="" className={fieldClass}>
          <option value="">Select an interest</option>
          {INTERESTS.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
      </div>
      <button
        type="submit"
        disabled={pending}
        className="bg-accent px-5 py-2.5 text-sm tracking-wide text-white transition hover:bg-accent-deep disabled:opacity-60"
      >
        {pending ? "Sending…" : "Connect"}
      </button>
    </form>
  );
}
