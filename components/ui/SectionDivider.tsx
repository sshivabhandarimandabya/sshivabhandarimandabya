"use client";

import { motion } from "framer-motion";
import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";

/**
 * Thin section divider with a scroll-triggered lime-to-cyan sweep.
 * Sits over the section's top border so layout height stays unchanged.
 */
export default function SectionDivider() {
  const reduce = useSafeReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 z-[5] h-px overflow-hidden"
    >
      <div className="absolute inset-0 bg-[var(--line)]" />
      <motion.div
        className="absolute inset-y-0 left-0 w-full origin-left bg-gradient-to-r from-lime/80 via-cyan/40 to-transparent"
        initial={reduce ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 1, margin: "0px 0px -40px 0px" }}
        transition={{ duration: reduce ? 0 : 1.5, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  );
}
