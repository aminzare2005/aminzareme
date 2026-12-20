import Image from "next/image";
import Section from "../section";
import { WORK_ITEMS } from "@/constants/items";
import { SpotlightCard } from "../ui/spotlight-card";

function Work() {
  return (
    <Section id="work" index="01" label="Work">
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
