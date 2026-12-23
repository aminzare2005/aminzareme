import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import {
  BRAND_HANDLE,
  BRAND_NAME,
  CONTACT_EMAIL,
  SITE_URL,
} from "@/constants/site";

export const metadata: Metadata = {
  title: `Terms of Use | ${BRAND_NAME} (${BRAND_HANDLE})`,
  description:
    "Terms of use for aminzare.ir covering portfolio content, case studies, and external links.",
  alternates: { canonical: "/terms" },
  openGraph: {
    title: `Terms of Use | ${BRAND_NAME} (${BRAND_HANDLE})`,
    description:
      "Terms of use for aminzare.ir covering portfolio content and external links.",
    url: `${SITE_URL}/terms`,
    type: "website",
  },
};

export default function TermsPage() {
  return (
    <article className="space-y-8 py-4 md:py-6">
      <nav aria-label="Breadcrumb">
        <Link
          href="/"
          className="group inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted transition-colors hover:border-ink hover:text-ink"
        >
          <ArrowLeft className="size-3.5" />
          <span>home</span>
          <span aria-hidden>/</span>
          <span>terms</span>
        </Link>
      </nav>

      <header className="space-y-3">
        <h1 className="font-display text-4xl font-bold tracking-[-0.03em] text-ink md:text-5xl">
          Terms of Use
        </h1>
        <p className="max-w-prose text-sm leading-relaxed text-ink-muted">
          Terms governing the use of{" "}
          <Link href="/" className="underline underline-offset-4">
            {SITE_URL}
          </Link>
          , published by {BRAND_NAME} ({BRAND_HANDLE}).
        </p>
      </header>

      <hr className="section-rule" aria-hidden />

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-ink">
          1. Portfolio Content
        </h2>
        <p className="max-w-prose text-sm leading-relaxed text-ink-muted">
          All case studies, project descriptions, and editorial copy on this
          website are provided for informational purposes to document products
          and engineering work by {BRAND_NAME} ({BRAND_HANDLE}).
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-ink">
          2. Intellectual Property
        </h2>
        <p className="max-w-prose text-sm leading-relaxed text-ink-muted">
          Original text, visual assets, and case study materials remain the
          property of {BRAND_NAME} unless otherwise noted. Third-party product
          names and trademarks belong to their respective owners.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-ink">
          3. Contact &amp; Support
        </h2>
        <p className="max-w-prose text-sm leading-relaxed text-ink-muted">
          For permissions, corrections, or support inquiries, contact{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="underline underline-offset-4 hover:text-ink"
          >
            {CONTACT_EMAIL}
          </a>{" "}
          or visit{" "}
          <Link href="/contact" className="underline underline-offset-4">
            /contact
          </Link>
          .
        </p>
      </section>
    </article>
  );
}
