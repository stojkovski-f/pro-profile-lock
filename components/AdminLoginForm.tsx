"use client";

import { useActionState } from "react";
import { adminLogin, type AdminFormState } from "@/lib/subscribers";

export function AdminLoginForm() {
  const [state, action, pending] = useActionState<AdminFormState, FormData>(adminLogin, null);

  return (
    <form action={action} className="space-y-4">
      {state?.error ? (
        <p className="text-sm text-accent" role="alert">
          {state.error}
        </p>
      ) : null}
      <div className="space-y-1">
        <label htmlFor="password" className="text-sm text-muted">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
          className="w-full border border-line bg-white px-3 py-2.5 text-base outline-none focus:border-accent"
        />
      </div>
      <button
        type="submit"
        disabled={pending}
        className="bg-accent px-5 py-2.5 text-sm text-white hover:bg-accent-deep disabled:opacity-60"
      >
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
