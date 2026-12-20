"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * SpotlightCard (adapted from VibeFarsi spotlight-card).
 * A soft radial highlight follows the pointer across the card and illuminates its border.
 */
export function SpotlightCard({
  children,
  className,
  innerClassName,
  variant = "light",
  accentColor,
}: {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  variant?: "light" | "dark";
  accentColor?: string;
}) {
  const [p, setP] = React.useState({ x: -300, y: -300 });
  const isDark = variant === "dark";

  const glow = isDark
    ? `radial-gradient(240px circle at ${p.x}px ${p.y}px, rgba(255, 255, 255, 0.22), transparent 70%)`
    : accentColor
      ? `radial-gradient(240px circle at ${p.x}px ${p.y}px, ${accentColor}66, transparent 70%)`
      : `radial-gradient(220px circle at ${p.x}px ${p.y}px, rgba(10, 10, 10, 0.12), transparent 70%)`;

  return (
    <div
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setP({ x: e.clientX - r.left, y: e.clientY - r.top });
      }}
      onMouseLeave={() => setP({ x: -300, y: -300 })}
      className={cn(
        "relative rounded-3xl p-px transition-all duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)] hover:-translate-y-0.5",
        isDark
          ? "bg-white/12 shadow-[0_20px_50px_rgba(10,10,10,0.22)]"
          : "bg-line shadow-[0_1px_2px_rgba(10,10,10,0.03)] hover:shadow-[0_14px_34px_rgba(10,10,10,0.06)]",
        className,
      )}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-3xl transition-opacity duration-300"
        style={{ background: glow }}
      />
      <div
        className={cn(
          "relative h-full w-full rounded-[calc(1.5rem-1px)]",
          isDark
            ? "bg-dark text-white"
            : "bg-surface/95 text-ink",
          innerClassName,
        )}
      >
        {children}
      </div>
    </div>
  );
}
