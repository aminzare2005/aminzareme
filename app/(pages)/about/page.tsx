import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import {
  BRAND_HANDLE,
  BRAND_NAME,
  CONTACT_EMAIL,
  SITE_URL,
} from "@/constants/site";
import { hard_skills, soft_skills, WORK_ITEMS } from "@/constants/items";
import { CASE_STUDIES } from "@/constants/case-studies";

export const metadata: Metadata = {
  title: `About ${BRAND_NAME} (${BRAND_HANDLE}) — Digital Creator & Technical Product Manager`,
  description:
    "Background, ventures, technical stack, and product engineering work of Amin Zare (aminzare), Co-Founder of HQ4 and builder of Selka, Vlonefarsi, and Webha.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: `About ${BRAND_NAME} (${BRAND_HANDLE})`,
    description:
      "Background, ventures, and technical product management work of Amin Zare (aminzare).",
    url: `${SITE_URL}/about`,
    type: "profile",
  },
};

export default function AboutPage() {
  return (
    <article className="space-y-10 py-4 md:py-6">
      <nav aria-label="Breadcrumb">
        <Link
          href="/"
          className="group inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted transition-colors hover:border-ink hover:text-ink"
        >
          <ArrowLeft className="size-3.5" />
          <span>home</span>
          <span aria-hidden>/</span>
          <span>about</span>
        </Link>
      </nav>

      <header className="space-y-4">
        <h1 className="font-display text-4xl font-bold tracking-[-0.03em] text-ink md:text-5xl">
          About Amin Zare ({BRAND_HANDLE})
        </h1>
        <p className="max-w-prose text-base leading-relaxed text-ink-muted md:text-lg">
          <strong>Amin Zare ({BRAND_HANDLE})</strong> is a digital creator,
          technical product manager, and frontend developer based in Shiraz,
          Iran. He is the Co-Founder of <strong>HQ4</strong> and builds
          AI-enabled web applications, multi-tenant e-commerce platforms, and
          developer communities.
        </p>
      </header>

      <hr className="section-rule" aria-hidden />

      <section className="space-y-4">
        <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
          Identity &amp; Practice
        </h2>
        <p className="max-w-prose text-sm leading-relaxed text-ink-muted">
          Technical product management in Amin Zare&apos;s practice is defined
          as bridging product strategy, user experience, and hands-on frontend
          engineering to ship reliable web software. Across his projects, he
          combines modern frameworks such as{" "}
          <a
            href="https://nextjs.org/docs"
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-line-strong underline-offset-4 hover:text-ink"
          >
            Next.js
          </a>
          ,{" "}
          <a
            href="https://react.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-line-strong underline-offset-4 hover:text-ink"
          >
            React
          </a>
          , and{" "}
          <a
            href="https://www.typescriptlang.org"
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-line-strong underline-offset-4 hover:text-ink"
          >
            TypeScript
          </a>{" "}
          with visual design and creator-focused distribution.
        </p>
        <blockquote className="rounded-2xl border border-line bg-surface px-5 py-4 text-sm italic leading-relaxed text-ink">
          &ldquo;Building cool products with AI, trying to connect tech to the
          creative industry.&rdquo;
          <footer className="mt-2 font-mono text-xs not-italic text-ink-faint">
            — <cite>Amin Zare ({BRAND_HANDLE})</cite>
          </footer>
        </blockquote>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
          Ventures &amp; Roles
        </h2>
        <ul className="space-y-3">
          {WORK_ITEMS.map((item) => (
            <li
              key={item.company}
              className="rounded-2xl border border-line bg-surface p-5"
            >
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display text-base font-semibold text-ink">
                  {item.company}
                </h3>
                <span className="rounded-full border border-line bg-paper px-2.5 py-0.5 font-mono text-[11px] text-ink-muted">
                  {item.position}
                </span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                {item.description}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
          Documented Case Studies
        </h2>
        <ul className="grid gap-3 sm:grid-cols-3">
          {CASE_STUDIES.map((study) => (
            <li key={study.slug}>
              <Link
                href={`/projects/${study.slug}`}
                className="flex h-full flex-col justify-between rounded-2xl border border-line bg-surface p-4 transition-colors hover:border-line-strong"
              >
                <div>
                  <h3 className="font-display text-base font-semibold text-ink">
                    {study.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                    {study.subtitle}
                  </p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 font-mono text-[11px] text-ink-faint">
                  <span>Read case study</span>
                  <ArrowUpRight className="size-3" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
          Core Technical Stack
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-line bg-surface p-5">
            <h3 className="font-mono text-xs uppercase tracking-wider text-ink-faint">
              Engineering
            </h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {hard_skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full border border-line bg-paper px-3 py-1 font-mono text-xs text-ink"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-line bg-surface p-5">
            <h3 className="font-mono text-xs uppercase tracking-wider text-ink-faint">
              Design &amp; Workflow
            </h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {soft_skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full border border-line bg-paper px-3 py-1 font-mono text-xs text-ink"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="space-y-3 rounded-2xl border border-line bg-surface p-6">
        <h2 className="font-display text-xl font-semibold text-ink">
          Get in Touch
        </h2>
        <p className="text-sm leading-relaxed text-ink-muted">
          For product collaborations, consulting, or press inquiries, visit the{" "}
          <Link
            href="/contact"
            className="underline decoration-line-strong underline-offset-4 hover:text-ink"
          >
            Contact page
          </Link>{" "}
          or email{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="underline decoration-line-strong underline-offset-4 hover:text-ink"
          >
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </section>
    </article>
  );
}
