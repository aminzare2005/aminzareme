import Section from "../section";
import { COMMUNITY_ITEMS } from "@/constants/items";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SpotlightCard } from "../ui/spotlight-card";

export default function Communities() {
  return (
    <Section id="communities" index="04" label="Communities">
      <ul className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        {COMMUNITY_ITEMS.map((item) => {
          const brand = `#${item.color}`;
          return (
            <li key={item.name}>
              <a
                href={item.link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group block h-full"
              >
                <SpotlightCard
                  accentColor={brand}
                  innerClassName="relative flex h-full items-center gap-3.5 overflow-hidden p-5"
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -top-10 -left-10 size-32 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-15"
                    style={{ backgroundColor: brand }}
                  />
                  <div className="relative size-12 shrink-0 overflow-hidden rounded-2xl border border-line bg-paper p-1.5 transition-colors duration-300 group-hover:border-line-strong">
                    <Image
                      draggable={false}
                      width={56}
                      height={56}
                      src={item.logo || ""}
                      alt={item.name}
                      className="size-full rounded-xl object-contain"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display truncate text-base font-semibold tracking-tight text-ink">
                      {item.name}
                    </h3>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-faint">
                      <span
                        aria-hidden
                        className="size-1.5 shrink-0 rounded-full opacity-75 transition-opacity duration-300 group-hover:opacity-100"
                        style={{ backgroundColor: brand }}
                      />
                      {item.role}
                    </span>
                  </div>
                  <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line bg-paper text-ink-muted transition-colors duration-200 group-hover:border-line-strong group-hover:bg-zinc-100 group-hover:text-ink">
                    <ArrowUpRight className="size-4" />
                  </span>
                </SpotlightCard>
              </a>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
