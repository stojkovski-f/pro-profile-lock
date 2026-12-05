import { redirect } from "next/navigation";
import { comingSoon } from "@/lib/flags";

export default function ComingSoonPage() {
  if (!comingSoon) redirect("/");

  return (
    <main className="grid min-h-dvh place-items-center px-6">
      <p className="text-center font-serif text-3xl">Website coming soon.</p>
    </main>
  );
}
