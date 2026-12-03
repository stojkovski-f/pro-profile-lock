import { Suspense } from "react";
import { approveByToken } from "@/lib/access";

export default function ApprovePage({ params }: PageProps<"/approve/[token]">) {
  return (
    <Suspense
      fallback={
        <main className="mx-auto flex min-h-full w-full max-w-xl flex-1 flex-col justify-center px-6 py-24 text-sm text-muted">
          Opening the link…
        </main>
      }
    >
      <ApprovalResult params={params} />
    </Suspense>
  );
}

async function ApprovalResult({ params }: { params: PageProps<"/approve/[token]">["params"] }) {
  const { token } = await params;
  const result = await approveByToken(token);

  return (
    <main className="mx-auto flex min-h-full w-full max-w-xl flex-1 flex-col justify-center px-6 py-24">
      {result.ok ? (
        <>
          <h1 className="font-serif text-4xl leading-tight text-ink">
            Congrats, you have added another person to your network!
          </h1>
          {result.emailFailed ? (
            <p className="mt-6 text-sm leading-6 text-muted">
              They are allowed in. The notice email could not be sent. They can request a sign-in link from
              the profile.
            </p>
          ) : null}
        </>
      ) : (
        <h1 className="font-serif text-4xl text-ink">This link is not valid.</h1>
      )}
    </main>
  );
}
