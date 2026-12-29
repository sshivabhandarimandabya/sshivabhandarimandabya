"use client";

import { useEffect, useState } from "react";
import { motion, useScroll } from "framer-motion";
import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";
import { ArrowUp } from "lucide-react";
import { scrollToId } from "@/lib/scroll";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  const { scrollYProgress } = useScroll();
  const reduce = useSafeReducedMotion();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 720);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.button
      type="button"
      onClick={() => scrollToId("home")}
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className="group fixed bottom-5 right-5 z-[70] grid h-12 w-12 place-items-center rounded-full border border-[var(--line-strong)] bg-[rgba(13,16,22,0.82)] text-ink shadow-[0_18px_40px_-16px_rgba(0,0,0,0.9)] backdrop-blur-xl transition-colors duration-300 hover:border-lime/60 hover:text-lime md:bottom-8 md:right-8"
      initial={false}
      animate={{
        opacity: visible ? 1 : 0,
        scale: visible ? 1 : 0.8,
        y: visible ? 0 : 10,
      }}
      transition={{
        duration: reduce ? 0 : 0.35,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <svg
        viewBox="0 0 48 48"
        className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
        aria-hidden="true"
      >
        <motion.circle
          cx="24"
          cy="24"
          r="22"
          fill="none"
          stroke="var(--lime)"
          strokeWidth="1.5"
          strokeLinecap="round"
          style={{ pathLength: scrollYProgress }}
        />
      </svg>
      <ArrowUp
        className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
    </motion.button>
  );
}
