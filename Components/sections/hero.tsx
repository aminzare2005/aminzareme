import CalculateAge from "../calculateAge";
import Image from "next/image";
import Link from "next/link";
import { BOOKING_URL, OPEN_TO_WORK } from "@/constants/site";
import {
  ArrowDown,
  ArrowUpRight,
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  Mail,
} from "lucide-react";
import { BsTwitterX } from "react-icons/bs";
import { StatusCapsule } from "../ui/status-capsule";

const TAGS = [
  "digital creator",
  "product builder",
] as const;

const SOCIALS = [
  { href: "/github", label: "GitHub", icon: <GithubIcon className="size-[17px]" /> },
  { href: "/linkedin", label: "LinkedIn", icon: <LinkedinIcon className="size-[17px]" /> },
  { href: "/x", label: "X (Twitter)", icon: <BsTwitterX className="size-[15px]" /> },
  { href: "/ig", label: "Instagram", icon: <InstagramIcon className="size-[17px]" /> },
] as const;

async function Hero() {
  return (
    <section id="hero" className="scroll-mt-10 pt-6 pb-14 md:pt-10 md:pb-16">
      <div className="flex flex-col items-center text-center">
        {/* 1. Circular Avatar */}
        <div className="relative mb-5 size-16 md:size-20">
          <div className="relative size-full overflow-hidden rounded-full ring-1 ring-line-strong shadow-[0_8px_30px_rgba(10,10,10,0.08)]">
            <Image
              draggable="false"
              className="object-cover"
              alt="Portrait of Amin Zare"
              src="/assets/avatar.webp"
              fill
              sizes="80px"
              quality={95}
              priority
              fetchPriority="high"
            />
          </div>
        </div>

        {/* 2. Interactive Green Status Capsule + Sliding Local Time */}
        <StatusCapsule openToWork={OPEN_TO_WORK} />

        {/* 3. Display Headline */}
        <h1 className="font-display text-4xl font-bold tracking-[-0.03em] leading-[1.05] text-ink sm:text-5xl md:text-[56px]">
          Hey, I&apos;m Amin Zare
        </h1>

        {/* 4. Clean Typographic Role Line (no pill clutter) */}
        <p className="mt-3 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 font-mono text-xs text-ink-faint">
          <span className="sr-only">aminzare</span>
          <span>
            <CalculateAge />
          </span>
          {TAGS.map((tag) => (
            <span key={tag} className="inline-flex items-center gap-2">
              <span aria-hidden className="text-ink-faint/40">
                /
              </span>
              <span>{tag}</span>
            </span>
          ))}
        </p>

        {/* 5. Direct-answer BLUF intro naming the entity (visually hidden, rendered in raw HTML) */}
        <p className="sr-only">
          <strong className="font-semibold text-ink">
            Amin Zare (aminzare)
          </strong>{" "}
          is a digital creator, technical product manager, and frontend
          developer based in Shiraz, Iran.{" "}
          <strong className="font-semibold text-ink">aminzare.ir</strong> is
          defined as his official portfolio and product engineering hub,
          documenting work as Co-Founder of{" "}
          <Link
            href="/about"
            className="underline decoration-line-strong underline-offset-4 hover:text-ink"
          >
            HQ4
          </Link>{" "}
          and builder of{" "}
          <Link
            href="/projects/selka"
            className="underline decoration-line-strong underline-offset-4 hover:text-ink"
          >
            Selka
          </Link>
          ,{" "}
          <Link
            href="/projects/vlonefarsi"
            className="underline decoration-line-strong underline-offset-4 hover:text-ink"
          >
            Vlonefarsi
          </Link>
          , and{" "}
          <Link
            href="/projects/webha"
            className="underline decoration-line-strong underline-offset-4 hover:text-ink"
          >
            Webha
          </Link>
          .
        </p>

        {/* 6. Inline Social Links */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          {SOCIALS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              prefetch={false}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.label}
              title={item.label}
              className="grid size-9.5 place-items-center rounded-full border border-line bg-paper text-ink-muted transition-colors duration-200 hover:border-line-strong hover:bg-zinc-100 hover:text-ink active:scale-95"
            >
              {item.icon}
            </Link>
          ))}
          <span aria-hidden className="mx-1 h-4 w-px bg-line-strong" />
          <a
            href="mailto:2005aminzare@gmail.com"
            aria-label="Email 2005aminzare@gmail.com"
            title="2005aminzare@gmail.com"
            className="grid size-9.5 place-items-center rounded-full border border-line bg-paper text-ink-muted transition-colors duration-200 hover:border-line-strong hover:bg-zinc-100 hover:text-ink active:scale-95"
          >
            <Mail className="size-[17px]" />
          </a>
        </div>

        {/* 7. Focused Primary CTA + Subtle Scroll Link */}
        <div className="mt-7 flex flex-col items-center gap-3.5">
          {OPEN_TO_WORK && (
            <Link
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="shine-sweep group inline-flex h-11.5 items-center justify-center gap-2 rounded-full bg-dark px-7 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(10,10,10,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(10,10,10,0.26)] active:scale-[0.98]"
            >
              <span>Book a Meeting</span>
              <ArrowUpRight className="size-4 text-white/75 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
            </Link>
          )}
          <Link
            href="#projects"
            className="group inline-flex items-center gap-1.5 text-xs font-medium text-ink-faint transition-colors hover:text-ink"
          >
            <span>See my projects</span>
            <ArrowDown className="size-3.5 transition-transform duration-200 group-hover:translate-y-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Hero;
