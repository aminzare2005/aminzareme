import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * BorderBeam (adapted from VibeFarsi border-beam).
 * A luminous silver beam travels around the card border using CSS `@property --beam-angle`.
 */
export function BorderBeam({
  children,
  className,
  innerClassName,
  duration = 5,
  color = "rgba(255, 255, 255, 0.72)",
}: {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  duration?: number;
  color?: string;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-3xl bg-white/10 p-px shadow-[0_22px_60px_rgba(10,10,10,0.24)]",
        className,
      )}
    >
      <span
        aria-hidden
        className="animate-border-beam pointer-events-none absolute inset-[-120%]"
        style={{
          background: `conic-gradient(from var(--beam-angle), transparent 0 74%, ${color} 90%, transparent 100%)`,
          animation: `beam ${duration}s linear infinite`,
        }}
      />
      <div
        className={cn(
          "relative h-full w-full rounded-[calc(1.5rem-1px)] bg-dark text-white",
          innerClassName,
        )}
      >
        {children}
      </div>
    </div>
  );
}
