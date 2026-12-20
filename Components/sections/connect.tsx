import Section from "../section";
import { DisplayVersion } from "../displayVersion";
import { BorderBeam } from "../ui/border-beam";
import { ArrowUpRight, Mail } from "lucide-react";
import Link from "next/link";

function Connect() {
  return (
    <Section id="connect">
      <BorderBeam innerClassName="relative overflow-hidden px-6 py-16 text-center sm:px-10 md:px-14 md:py-20">
        {/* Subtle luminous silver glow */}
        <span
          aria-hidden
          className="pointer-events-none absolute top-0 left-1/2 h-48 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.12] blur-3xl"
        />

        <div className="relative z-10 flex flex-col items-center gap-6">
          <div className="space-y-3">
            <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl md:text-5xl">
              Let&apos;s build something
            </h2>
            <p className="mx-auto text-sm leading-relaxed text-white/70 md:text-base">
              Have a product idea or creative collaboration in mind?
              <br />
              Reach out directly.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              title="Email me for projects & connection"
              href="mailto:hi@aminzare.me"
              className="shine-sweep inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-dark transition-transform duration-300 hover:-translate-y-0.5 active:scale-[0.98]"
            >
              <Mail className="size-4" />
              <span>hi@aminzare.me</span>
            </a>
            <Link
              href="/x"
              prefetch={false}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.06] px-5 text-sm font-medium text-white transition-all duration-300 hover:border-white/40 hover:bg-white/[0.12]"
            >
              <span>Message on X</span>
              <ArrowUpRight className="size-4 text-white/70" />
            </Link>
          </div>

          <div
            dir="ltr"
            className="mt-2 flex items-center justify-center gap-1.5 font-mono text-[11px] text-white/45"
          >
            Amin Zare ✶ v<DisplayVersion />
          </div>
        </div>
      </BorderBeam>
    </Section>
  );
}

export default Connect;
