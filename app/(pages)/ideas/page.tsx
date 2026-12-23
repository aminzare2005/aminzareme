import type { Metadata } from "next";
import Link from "next/link";
import { getAllIdeas } from "@/lib/ideas";
import { ArrowLeft, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Ideas & Collaborations | Amin Zare",
  description: "Active collaboration proposals and idea pitches",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function IdeasIndexPage() {
  const ideas = getAllIdeas();

  return (
    <div dir="ltr" className="space-y-8 py-4 md:py-6">
      <nav aria-label="Breadcrumb" className="flex justify-start">
        <Link
          href="/"
          className="group inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted transition-colors hover:border-ink hover:text-ink"
        >
          <ArrowLeft className="size-3.5" />
          <span>home</span>
        </Link>
      </nav>

      <header>
        <h1 className="font-display text-4xl font-bold tracking-[-0.03em] text-ink md:text-5xl">
          Ideas &amp; Collaborations
        </h1>
      </header>

      <hr className="section-rule" aria-hidden />

      {ideas.length === 0 ? (
        <div className="rounded-2xl border border-line bg-surface p-8 text-center text-sm text-ink-muted">
          No ideas found in <code>content/ideas/</code>.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3.5">
          {ideas.map((idea) => {
            const isPersian = idea.dir === "rtl";

            return (
              <Link
                key={idea.slug}
                href={`/ideas/${idea.slug}`}
                className="group flex flex-col justify-between gap-4 rounded-2xl border border-line bg-surface p-5 card-interactive hover:bg-ink/[0.03] sm:flex-row sm:items-center"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded border border-line bg-paper px-2 py-0.5 font-mono text-[11px] text-ink-faint">
                      /ideas/{idea.slug}
                    </span>
                  </div>

                  <h2
                    className={`text-lg font-bold text-ink md:text-xl ${
                      isPersian
                        ? "font-persian"
                        : "font-display tracking-tight"
                    }`}
                  >
                    {idea.title}
                  </h2>

                  {idea.subtitle && (
                    <p
                      className={`text-sm leading-relaxed text-ink-muted ${
                        isPersian ? "font-persian" : ""
                      }`}
                    >
                      {idea.subtitle}
                    </p>
                  )}
                </div>

                <div className="flex shrink-0 items-center gap-1.5 self-end text-xs font-medium text-ink-muted transition-colors group-hover:text-ink sm:self-center">
                  <span>View</span>
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
