import Section from "../section";

const MILESTONES = [
  {
    year: "2023",
    title: "Good but not for me!",
    description:
      "My first income was from video editing on my Instagram brand with millions of views.",
  },
  {
    year: "2024",
    title: "Time to earn",
    description:
      "I started learning modern frontend tech like NextJS and Expo.",
  },
  {
    year: "2025",
    title: "Real career starts",
    description:
      "I joined startups, made connections, bootcamps, and learned PM basics.",
  },
  {
    year: "2026",
    title: "JUST BUILD IT",
    description:
      "Launching products, building teams, going all-in on business.",
  },
] as const;

function Timeline() {
  return (
    <Section id="path" index="05" label="Timeline">
      <ol>
        {MILESTONES.map((milestone, i) => {
          const isFirst = i === 0;
          const isLast = i === MILESTONES.length - 1;
          return (
            <li key={milestone.year} className="relative flex gap-4">
              {/* Left rail: full-height continuous line + dot centered with the h-6 year pill */}
              <div className="relative flex w-5 shrink-0 justify-center">
                {!isFirst && (
                  <span
                    aria-hidden
                    className="absolute top-0 h-3 w-px bg-line-strong"
                  />
                )}
                {!isLast && (
                  <span
                    aria-hidden
                    className="absolute top-3 bottom-0 w-px bg-line-strong"
                  />
                )}
                <div className="relative z-10 flex h-6 items-center justify-center">
                  {isLast ? (
                    <span
                      aria-hidden
                      className="relative flex size-3.5 items-center justify-center rounded-full bg-zinc-200 ring-[3px] ring-paper"
                    >
                      <span className="size-2 rounded-full bg-dark" />
                    </span>
                  ) : (
                    <span
                      aria-hidden
                      className="size-2 rounded-full bg-zinc-400 ring-[3px] ring-paper"
                    />
                  )}
                </div>
              </div>

              {/* Right content (bottom padding lives here so the left rail stretches the full row) */}
              <div className={`min-w-0 flex-1 ${!isLast ? "pb-8" : ""}`}>
                <time className="flex h-6 w-fit items-center rounded-full border border-line bg-surface px-2.5 font-mono text-[11px] leading-none uppercase tracking-[0.14em] text-ink-faint">
                  {milestone.year}
                </time>
                <h3 className="font-display mt-2 text-lg font-semibold tracking-tight text-ink">
                  {milestone.title}
                </h3>
                <p className="mt-1 max-w-prose text-sm leading-relaxed text-ink-muted">
                  {milestone.description}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}

export default Timeline;
