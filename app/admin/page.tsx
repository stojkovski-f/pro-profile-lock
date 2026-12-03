import { Suspense } from "react";
import { redirect } from "next/navigation";
import { SubscriberRow } from "@/components/SubscriberRow";
import { prisma } from "@/lib/db";
import { interestLabel } from "@/lib/interest";
import { isAdmin } from "@/lib/session";
import { adminSignOut } from "@/lib/subscribers";

export default function AdminPage() {
  return (
    <Suspense fallback={<main className="mx-auto w-full max-w-4xl px-6 py-16 text-sm text-muted">Loading…</main>}>
      <AdminList />
    </Suspense>
  );
}

async function AdminList() {
  if (!(await isAdmin())) redirect("/admin/login");

  const subscribers = await prisma.subscriber.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <main className="mx-auto w-full max-w-4xl px-6 py-16">
      <div className="flex items-baseline justify-between gap-4">
        <div>
          <h1 className="font-serif text-4xl">Subscribers</h1>
          <p className="mt-2 text-sm text-muted">Names start blank until you add one, unless the visitor gave one.</p>
        </div>
        <form action={adminSignOut}>
          <button type="submit" className="text-sm text-muted underline-offset-4 hover:underline">
            Sign out
          </button>
        </form>
      </div>
      {subscribers.length === 0 ? (
        <p className="mt-12 text-sm text-muted">No connection requests yet.</p>
      ) : (
        <div className="mt-8">
          {subscribers.map((subscriber) => (
            <SubscriberRow
              key={subscriber.id}
              id={subscriber.id}
              email={subscriber.email}
              name={subscriber.name ?? ""}
              interest={interestLabel(subscriber.interest)}
              status={subscriber.status}
            />
          ))}
        </div>
      )}
    </main>
  );
}
