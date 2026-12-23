import Image from "next/image";
import Section from "../section";
import { WORK_ITEMS } from "@/constants/items";
import { SpotlightCard } from "../ui/spotlight-card";

function Work() {
  return (
    <Section id="work" index="01" label="Work">
      <div className="sr-only">
        <p className="max-w-prose text-sm leading-relaxed text-ink-muted">
          Technical product management in{" "}
          <strong className="font-medium text-ink">aminzare</strong>&apos;s
          practice refers to combining product strategy, UX systems, and
          server-rendered{" "}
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
          engineering with{" "}
          <a
            href="https://tailwindcss.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-line-strong underline-offset-4 hover:text-ink"
          >
            Tailwind CSS
          </a>{" "}
          and{" "}
          <a
            href="https://schema.org"
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-line-strong underline-offset-4 hover:text-ink"
          >
            Schema.org
          </a>{" "}
          structured data.
        </p>
        <blockquote className="rounded-2xl border border-line bg-surface px-4 py-3 text-sm italic leading-relaxed text-ink">
          &ldquo;Building cool products with AI, trying to connect tech to the
          creative industry.&rdquo;
          <footer className="mt-1 font-mono text-[11px] not-italic text-ink-faint">
            — <cite>Amin Zare (aminzare)</cite>
          </footer>
        </blockquote>
      </div>
      <div className="space-y-3.5">
        {WORK_ITEMS.map((item) => (
          <SpotlightCard
            key={item.company}
            innerClassName="flex items-center gap-3.5 p-5"
          >
            <div className="relative size-12 shrink-0 overflow-hidden rounded-2xl border border-line bg-paper">
              <Image
                src={item.image}
                alt={item.company}
                width={56}
                height={56}
                draggable="false"
                className="size-full object-cover"
              />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display text-base font-semibold tracking-tight text-ink">
                  {item.company}
                </h3>
                <span className="rounded-full border border-line bg-paper px-2.5 py-0.5 font-mono text-[11px] text-ink-muted">
                  {item.position}
                </span>
              </div>
              <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                {item.description}
              </p>
            </div>
          </SpotlightCard>
        ))}
      </div>
    </Section>
  );
}

export default Work;
