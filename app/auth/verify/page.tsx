import { Suspense } from "react";
import { signInWithToken } from "@/lib/subscribers";

export default function VerifyPage({ searchParams }: PageProps<"/auth/verify">) {
  return (
    <Suspense
      fallback={
        <main className="mx-auto w-full max-w-xl px-6 py-24 text-sm text-muted">Opening the link…</main>
      }
    >
      <VerifyPrompt searchParams={searchParams} />
    </Suspense>
  );
}

async function VerifyPrompt({ searchParams }: { searchParams: PageProps<"/auth/verify">["searchParams"] }) {
  const query = await searchParams;
  const token = typeof query.token === "string" ? query.token : "";
  const misconfigured = query.error === "config";

  return (
    <main className="mx-auto flex min-h-full w-full max-w-xl flex-1 flex-col justify-center px-6 py-24">
      {token ? (
        <>
          <h1 className="font-serif text-4xl leading-tight text-ink">Open the profile</h1>
          <p className="mt-6 text-sm leading-6 text-muted">
            This sign-in link is ready. Continue to view Tiziana Fuoco’s profile.
          </p>
          {misconfigured ? (
            <p className="mt-4 text-sm text-accent" role="alert">
              Sign-in is not configured yet. The session secret is missing.
            </p>
          ) : null}
          <form action={signInWithToken} className="mt-8">
            <input type="hidden" name="token" value={token} />
            <button
              type="submit"
              className="bg-accent px-5 py-2.5 text-sm tracking-wide text-white transition hover:bg-accent-deep"
            >
              Continue
            </button>
          </form>
        </>
      ) : (
        <h1 className="font-serif text-4xl text-ink">This link is not valid.</h1>
      )}
    </main>
  );
}
