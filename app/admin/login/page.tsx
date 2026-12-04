import { Suspense } from "react";
import { redirect } from "next/navigation";
import { AdminLoginForm } from "@/components/AdminLoginForm";
import { isAdmin } from "@/lib/session";

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<main className="mx-auto w-full max-w-md px-6 py-24 text-sm text-muted">Loading…</main>}>
      <LoginGate />
    </Suspense>
  );
}

async function LoginGate() {
  if (await isAdmin()) redirect("/admin");

  return (
    <main className="mx-auto w-full max-w-md px-6 py-24">
      <h1 className="font-serif text-4xl">Admin</h1>
      <p className="mt-3 text-sm text-muted">Sign in to review connection requests and edit the profile.</p>
      <div className="mt-8">
        <AdminLoginForm />
      </div>
    </main>
  );
}
