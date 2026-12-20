"use client";
import { cn } from "@/lib/utils";
import React from "react";
import { motion, useReducedMotion } from "framer-motion";

function Section({
  children,
  index,
  label,
  id,
  className,
  classNameWrapper,
  animate = true,
  showRule = true,
}: {
  children: React.ReactNode;
  /** Subtle mono index, e.g. "01" */
  index?: string;
  /** Display section heading, e.g. "Work" */
  label?: string;
  id?: string;
  className?: string;
  classNameWrapper?: string;
  animate?: boolean;
  showRule?: boolean;
}) {
  const reduceMotion = useReducedMotion();

  const content = (
    <>
      {showRule && <hr className="section-rule mb-12 md:mb-14" aria-hidden />}
      {label && (
        <div className="mb-6 flex items-baseline justify-between gap-4">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-ink md:text-[26px]">
            {label}
          </h2>
        </div>
      )}
      <div className={cn(className)}>
        <div className={cn(classNameWrapper)}>{children}</div>
      </div>
    </>
  );

  if (!animate) {
    return (
      <section id={id} className="scroll-mt-10 pb-12 md:pb-14">
        {content}
      </section>
    );
  }

  return (
    <motion.section
      id={id}
      className="scroll-mt-10 pb-12 md:pb-14"
      initial={{ opacity: 0, y: reduceMotion ? 0 : 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px 0px" }}
      transition={
        reduceMotion
          ? { duration: 0.2 }
          : { type: "spring", bounce: 0, duration: 0.55 }
      }
    >
      {content}
    </motion.section>
  );
}

export default Section;
