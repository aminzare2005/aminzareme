import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getIdea, getIdeaSlugs } from "@/lib/ideas";
import { Markdown } from "@/Components/ui/markdown";
import { BorderBeam } from "@/Components/ui/border-beam";
import {
  ArrowLeft,
  ArrowUpRight,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";

type Props = {
  params: Promise<{ slug: string }>;
};

const PHONE_E164 = "+989164576853";
const PHONE_DISPLAY = "+98 916 457 6853";
const WHATSAPP_URL = "https://wa.me/989164576853";
import { BRAND_HANDLE, BRAND_NAME, SITE_URL } from "@/constants/site";

const EMAIL = "2005aminzare@gmail.com";

export async function generateStaticParams() {
  return getIdeaSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const idea = getIdea(slug);
  if (!idea) return { title: "Page Not Found | Amin Zare" };

  return {
    title: `${idea.title} | Amin Zare`,
    description: idea.subtitle || "Collaboration proposal",
    robots: {
      index: false,
      follow: false,
      googleBot: {
        index: false,
        follow: false,
      },
    },
    openGraph: {
      title: `${idea.title} | Amin Zare`,
      description: idea.subtitle || "Collaboration proposal",
      url: `${SITE_URL}/ideas/${slug}`,
      siteName: `${BRAND_NAME} (${BRAND_HANDLE})`,
      type: "article",
    },
  };
}

export default async function IdeaPage({ params }: Props) {
  const { slug } = await params;
  const idea = getIdea(slug);
  if (!idea) notFound();

  const isRtl = idea.dir === "rtl";
  const ctaTitle =
    idea.ctaTitle ?? (isRtl ? "پایه همکاری هستید؟" : "Interested in collaborating?");
  const ctaSubtitle =
    idea.ctaSubtitle ??
    (isRtl
      ? "برای بررسی جزئیات، مدل درآمدی یا شروع همکاری مستقیماً تماس بگیرید یا در واتساپ پیام بدید."
      : "Reach out directly via WhatsApp, phone, or email to discuss details and next steps.");

  return (
    <article
      dir={idea.dir}
      className={`space-y-8 py-4 md:py-6 ${isRtl ? "font-persian" : ""}`}
    >
      {/* Top breadcrumb */}
      <nav aria-label="Breadcrumb" dir="ltr" className="flex justify-start">
        <Link
          href="/"
          className="group inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted transition-colors hover:border-ink hover:text-ink"
        >
          <ArrowLeft className="size-3.5" />
          <span>home</span>
        </Link>
      </nav>

      {/* Header & Meta */}
      <header className="space-y-4">
        <div className="space-y-3">
          <h1
            className={`text-3xl font-bold text-ink md:text-5xl ${
              isRtl
                ? "font-persian leading-tight"
                : "font-display tracking-[-0.03em]"
            }`}
          >
            {idea.title}
          </h1>
          {idea.subtitle && (
            <p className="text-base leading-relaxed text-ink-muted md:text-lg">
              {idea.subtitle}
            </p>
          )}
        </div>
      </header>

      {/* Optional Cover Image */}
      {idea.coverImage && (
        <div className="relative aspect-video w-full overflow-hidden rounded-3xl border border-line bg-surface">
          <Image
            src={idea.coverImage}
            alt={idea.coverAlt || idea.title}
            fill
            className={
              idea.coverFit === "contain"
                ? "object-contain p-6 md:p-8"
                : "object-cover object-center"
            }
            sizes="(max-width: 768px) 100vw, 768px"
            priority
          />
        </div>
      )}

      {/* Optional Quick Links */}
      {idea.links.length > 0 && (
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {idea.links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-12 items-center justify-between gap-2 rounded-xl border border-line bg-surface px-4 py-3 text-sm font-medium text-ink card-interactive hover:bg-ink/5"
            >
              <span>{link.title}</span>
              <ArrowUpRight className="size-4 text-ink-faint transition-colors group-hover:text-ink" />
            </Link>
          ))}
        </div>
      )}

      <hr className="section-rule" aria-hidden />

      {/* Free-form Markdown Body */}
      <section className="pt-1">
        <Markdown content={idea.content} />
      </section>

      {/* Collaboration CTA */}
      <section className="pt-6">
        <BorderBeam innerClassName="relative overflow-hidden px-6 py-10 text-center sm:px-10 md:py-12">
          <span
            aria-hidden
            className="pointer-events-none absolute top-0 left-1/2 h-40 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.12] blur-3xl"
          />

          <div className="relative z-10 flex flex-col items-center gap-6">
            <div className="space-y-2.5">
              <h2
                className={`text-2xl font-bold text-white sm:text-3xl ${
                  isRtl ? "font-persian" : "font-display tracking-[-0.03em]"
                }`}
              >
                {ctaTitle}
              </h2>
              <p className="mx-auto max-w-lg text-sm leading-relaxed text-white/75 md:text-base">
                {ctaSubtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="shine-sweep inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-dark transition-transform duration-300 hover:-translate-y-0.5 active:scale-[0.98]"
              >
                <MessageCircle className="size-4" />
                <span>{isRtl ? "پیام در واتساپ" : "WhatsApp"}</span>
              </a>

              <a
                href={`tel:${PHONE_E164}`}
                dir="ltr"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-5 font-mono text-xs font-medium text-white transition-all duration-300 hover:border-white/40 hover:bg-white/[0.12]"
              >
                <Phone className="size-3.5 text-white/80" />
                <span>{PHONE_DISPLAY}</span>
              </a>

              <a
                href={`mailto:${EMAIL}`}
                dir="ltr"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-5 font-mono text-xs font-medium text-white transition-all duration-300 hover:border-white/40 hover:bg-white/[0.12]"
              >
                <Mail className="size-3.5 text-white/80" />
                <span>{EMAIL}</span>
              </a>
            </div>
          </div>
        </BorderBeam>
      </section>
    </article>
  );
}
