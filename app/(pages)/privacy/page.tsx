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
  title: `Privacy Policy | ${BRAND_NAME} (${BRAND_HANDLE})`,
  description:
    "Privacy policy for aminzare.ir explaining analytics, external links, and data contact practices.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: `Privacy Policy | ${BRAND_NAME} (${BRAND_HANDLE})`,
    description:
      "Privacy policy for aminzare.ir explaining analytics and contact practices.",
    url: `${SITE_URL}/privacy`,
    type: "website",
  },
};

export default function PrivacyPage() {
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
          <span>privacy</span>
        </Link>
      </nav>

      <header className="space-y-3">
        <h1 className="font-display text-4xl font-bold tracking-[-0.03em] text-ink md:text-5xl">
          Privacy Policy
        </h1>
        <p className="max-w-prose text-sm leading-relaxed text-ink-muted">
          This privacy policy explains how {BRAND_NAME} ({BRAND_HANDLE}) handles
          information on{" "}
          <Link href="/" className="underline underline-offset-4">
            {SITE_URL}
          </Link>
          .
        </p>
      </header>

      <hr className="section-rule" aria-hidden />

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-ink">
          1. Analytics &amp; Cookies
        </h2>
        <p className="max-w-prose text-sm leading-relaxed text-ink-muted">
          This website uses Vercel Web Analytics to measure aggregate page
          views and performance without advertising trackers or cross-site
          behavioral profiling.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-ink">
          2. Direct Communications
        </h2>
        <p className="max-w-prose text-sm leading-relaxed text-ink-muted">
          When you send an email to{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="underline underline-offset-4 hover:text-ink"
          >
            {CONTACT_EMAIL}
          </a>{" "}
          or book a meeting via Google Calendar, your message and contact
          details are used solely to respond to your inquiry.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-ink">
          3. External Links
        </h2>
        <p className="max-w-prose text-sm leading-relaxed text-ink-muted">
          Pages on this site link to external services including GitHub,
          LinkedIn, X, Instagram, and live project deployments. Those services
          operate under their own privacy policies.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-ink">
          4. Contact
        </h2>
        <p className="max-w-prose text-sm leading-relaxed text-ink-muted">
          Questions about this policy can be sent to{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="underline underline-offset-4 hover:text-ink"
          >
            {CONTACT_EMAIL}
          </a>{" "}
          or via the{" "}
          <Link href="/contact" className="underline underline-offset-4">
            Contact page
          </Link>
          .
        </p>
      </section>
    </article>
  );
}
