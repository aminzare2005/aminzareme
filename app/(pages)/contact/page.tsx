import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Mail } from "lucide-react";
import {
  BOOKING_URL,
  BRAND_HANDLE,
  BRAND_NAME,
  CONTACT_EMAIL,
  SITE_URL,
} from "@/constants/site";

export const metadata: Metadata = {
  title: `Contact ${BRAND_NAME} (${BRAND_HANDLE})`,
  description:
    "Direct contact information, meeting booking, and official social channels for Amin Zare (aminzare).",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: `Contact ${BRAND_NAME} (${BRAND_HANDLE})`,
    description:
      "Reach Amin Zare (aminzare) via email, Google Calendar booking, or verified social profiles.",
    url: `${SITE_URL}/contact`,
    type: "website",
  },
};

const CHANNELS = [
  { label: "GitHub", handle: "@aminzare2005", href: "/github" },
  { label: "LinkedIn", handle: "aminzare2005", href: "/linkedin" },
  { label: "X (Twitter)", handle: "@aminzarex", href: "/x" },
  { label: "Instagram", handle: "@aminzarex", href: "/ig" },
  { label: "YouTube", handle: "@aminzarex", href: "/youtube" },
] as const;

export default function ContactPage() {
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
          <span>contact</span>
        </Link>
      </nav>

      <header className="space-y-4">
        <h1 className="font-display text-4xl font-bold tracking-[-0.03em] text-ink md:text-5xl">
          Contact {BRAND_NAME} ({BRAND_HANDLE})
        </h1>
        <p className="max-w-prose text-base leading-relaxed text-ink-muted md:text-lg">
          Reach out directly for technical product management, Next.js frontend
          engineering, or creative studio collaborations with HQ4.
        </p>
      </header>

      <hr className="section-rule" aria-hidden />

      <section className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-line bg-surface p-6 space-y-3">
          <h2 className="font-display text-lg font-semibold text-ink">
            Direct Email
          </h2>
          <p className="text-sm leading-relaxed text-ink-muted">
            Best for product inquiries, partnership proposals, and support.
          </p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="inline-flex items-center gap-2 rounded-full bg-dark px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            <Mail className="size-4" />
            <span>{CONTACT_EMAIL}</span>
          </a>
        </div>

        <div className="rounded-2xl border border-line bg-surface p-6 space-y-3">
          <h2 className="font-display text-lg font-semibold text-ink">
            Schedule a Meeting
          </h2>
          <p className="text-sm leading-relaxed text-ink-muted">
            Book an introductory call directly via Google Calendar (Asia/Tehran
            time zone).
          </p>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-paper px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-zinc-100"
          >
            <span>Book a Meeting</span>
            <ArrowUpRight className="size-4" />
          </a>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
          Official Channels
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {CHANNELS.map((channel) => (
            <li key={channel.label}>
              <Link
                href={channel.href}
                prefetch={false}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-line bg-surface px-5 py-4 transition-colors hover:border-line-strong"
              >
                <div>
                  <div className="font-display text-sm font-semibold text-ink">
                    {channel.label}
                  </div>
                  <div className="font-mono text-xs text-ink-faint">
                    {channel.handle}
                  </div>
                </div>
                <ArrowUpRight className="size-4 text-ink-muted" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
