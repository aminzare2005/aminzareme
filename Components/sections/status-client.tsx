"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, GithubIcon } from "lucide-react";
import type { GitHubStats } from "@/lib/github";
import { SpotlightCard } from "../ui/spotlight-card";

function CountUpNumber({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const spring = useSpring(0, { stiffness: 60, damping: 20 });
  const display = useTransform(spring, (v) => `${Math.round(v)}`);
  const [text, setText] = useState(String(value));

  useEffect(() => {
    if (isInView) {
      spring.set(value);
    } else {
      spring.jump(0);
    }
  }, [isInView, spring, value]);

  useEffect(() => {
    return display.on("change", (v) => setText(v));
  }, [display]);

  return (
    <span ref={ref} dir="ltr" className="font-semibold tabular-nums text-ink">
      <motion.span>+{text}</motion.span>
    </span>
  );
}

export default function StatusClient({ stats }: { stats: GitHubStats }) {
  return (
    <Link
      href="/github"
      prefetch={false}
      target="_blank"
      rel="noopener noreferrer"
      className="group block"
    >
      <SpotlightCard innerClassName="flex items-center justify-between gap-3.5 px-5 py-3.5">
        <div className="flex min-w-0 items-center gap-3">
          <div className="grid size-9 shrink-0 place-items-center rounded-xl border border-line bg-paper text-ink">
            <GithubIcon className="size-4" />
          </div>
          <div className="flex min-w-0 flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
            <span className="font-display text-sm font-semibold tracking-tight text-ink">
              GitHub
            </span>
            <span className="font-mono text-xs text-ink-faint">
              <CountUpNumber value={stats.followers} /> followers
              <span aria-hidden className="mx-1.5 text-ink-faint/50">
                ·
              </span>
              <CountUpNumber value={stats.publicRepos} /> repos
            </span>
          </div>
        </div>

        <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line bg-paper text-ink-muted transition-colors duration-200 group-hover:border-line-strong group-hover:bg-zinc-100 group-hover:text-ink">
          <ArrowUpRight className="size-4" />
        </span>
      </SpotlightCard>
    </Link>
  );
}
