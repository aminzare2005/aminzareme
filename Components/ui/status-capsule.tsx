"use client";

import { useState } from "react";
import { LocalTime } from "./local-time";
import { cn } from "@/lib/utils";

export function StatusCapsule({ openToWork }: { openToWork: boolean }) {
  const [pinned, setPinned] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setPinned((prev) => !prev)}
      aria-expanded={pinned}
      className={cn(
        "group relative mb-4 inline-flex items-center rounded-full border px-3.5 py-1.5 text-xs backdrop-blur-md transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none focus-visible:ring-2",
        openToWork
          ? "border-emerald-500/25 bg-gradient-to-b from-emerald-50/95 via-emerald-50/80 to-emerald-100/55 text-emerald-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_2px_10px_rgba(16,185,129,0.08)] hover:border-emerald-500/40 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_6px_20px_rgba(16,185,129,0.14)] focus-visible:ring-emerald-500/40"
          : "border-amber-500/25 bg-gradient-to-b from-amber-50/95 via-amber-50/80 to-amber-100/55 text-amber-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_2px_10px_rgba(245,158,11,0.08)] hover:border-amber-500/40 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_6px_20px_rgba(245,158,11,0.14)] focus-visible:ring-amber-500/40",
      )}
    >
      {/* Subtle top specular sheen */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-3 top-0 h-px bg-gradient-to-r from-transparent via-white/90 to-transparent"
      />

      {/* Primary status label */}
      <span className="inline-flex items-center gap-2 font-medium leading-none tracking-[-0.01em] whitespace-nowrap">
        {openToWork ? (
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-70 motion-reduce:hidden" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.7)]" />
          </span>
        ) : (
          <span className="inline-flex size-2 rounded-full bg-amber-500 shadow-[0_0_6px_rgba(245,158,11,0.7)]" />
        )}
        <span>{openToWork ? "Open to collab" : "Fully booked — shipping"}</span>
      </span>

      {/* Sliding location & local time reveal */}
      <span
        className={cn(
          "grid items-center transition-[grid-template-columns] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          pinned
            ? "grid-cols-[1fr]"
            : "grid-cols-[0fr] group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr]",
        )}
      >
        <span className="flex items-center overflow-hidden">
          <span
            className={cn(
              "inline-flex items-center gap-2.5 pl-2.5 font-mono text-[11px] leading-none whitespace-nowrap transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
              openToWork ? "text-emerald-800/80" : "text-amber-800/80",
              pinned
                ? "translate-x-0 opacity-100"
                : "-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100",
            )}
          >
            <span
              aria-hidden
              className={cn(
                "h-3 w-px shrink-0",
                openToWork ? "bg-emerald-500/25" : "bg-amber-500/25",
              )}
            />
            <LocalTime />
          </span>
        </span>
      </span>
    </button>
  );
}
