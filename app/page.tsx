import { Suspense } from "react";
import Image from "next/image";
import { connection } from "next/server";
import { ConnectForm } from "@/components/ConnectForm";
import { articles } from "@/content/articles";
import { signOut } from "@/lib/subscribers";
import { getVisitor } from "@/lib/session";

export default function Home({ searchParams }: PageProps<"/">) {
  return (
    <main className="mx-auto w-full max-w-2xl px-6 py-16 sm:py-24">
      <header>
        <p className="text-xs tracking-[0.22em] text-forest/80 uppercase">
          Polymer chemistry · Materials innovation
        </p>
        <h1 className="mt-5 font-serif text-6xl leading-[0.95] tracking-tight text-forest sm:text-7xl">
          Tiziana Fuoco
        </h1>
        <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-start">
          <Image
            src="/tiziana-fuoco.png"
            alt="Tiziana Fuoco"
            width={263}
            height={335}
            priority
            className="h-auto w-36 shrink-0 sm:w-40"
          />
          <div>
            <p className="font-serif text-2xl leading-snug text-ink">
              Welcome to my professional blog and profile.
            </p>
            <p className="mt-4 text-lg leading-8 text-ink/90">
              I&apos;m a chemist and PhD working at the intersection of polymer science, plastics and material
              performance. I explore practical ways to make commercial materials work better while reducing
              their environmental impact.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {["Polymer science", "Industrial applications", "Circular materials"].map((tag) => (
                <li key={tag} className="border border-line px-3 py-1 text-sm text-muted">
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </header>
      <Suspense fallback={<p className="mt-12 text-sm text-muted">Loading…</p>}>
        <ProfileAccess searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function ProfileAccess({
  searchParams,
}: {
  searchParams: PageProps<"/">["searchParams"];
}) {
  await connection();
  const [visitor, query] = await Promise.all([
    getVisitor().catch(() => null),
    searchParams,
  ]);

  if (visitor) {
    return (
      <section className="mt-16">
        <div className="flex items-baseline justify-between gap-4 border-t border-line pt-8">
          <h2 className="font-serif text-3xl">Notes</h2>
          <form action={signOut}>
            <button type="submit" className="text-sm text-muted underline-offset-4 hover:underline">
              Sign out
            </button>
          </form>
        </div>
        <div className="mt-10 space-y-12">
          {articles.map((article) => (
            <article key={article.title}>
              <h3 className="font-serif text-2xl">{article.title}</h3>
              {article.body.split("\n\n").map((paragraph) => (
                <p key={paragraph.slice(0, 24)} className="mt-4 leading-7 text-ink/90">
                  {paragraph}
                </p>
              ))}
            </article>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="mt-12 border-t border-line pt-8">
      <ConnectForm notice={typeof query.notice === "string" ? query.notice : undefined} />
    </section>
  );
}
