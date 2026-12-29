"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import LogoMark from "@/components/ui/LogoMark";
import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";

const INTRO_KEY = "sb-intro-seen";

export default function Preloader() {
  const [visible, setVisible] = useState(true);
  const reduce = useSafeReducedMotion();

  useEffect(() => {
    const html = document.documentElement;
    let seen = false;
    try {
      seen = window.sessionStorage.getItem(INTRO_KEY) === "1";
    } catch {
      seen = false;
    }

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches || seen) {
      setVisible(false);
      window.setTimeout(
        () => window.dispatchEvent(new Event("sb:intro-done")),
        0,
      );
      return;
    }

    html.classList.add("intro-lock");
    const timer = window.setTimeout(() => setVisible(false), 1400);

    return () => {
      window.clearTimeout(timer);
      html.classList.remove("intro-lock");
    };
  }, []);

  const handleExitComplete = () => {
    document.documentElement.classList.remove("intro-lock");
    window.dispatchEvent(new Event("sb:intro-done"));
    try {
      window.sessionStorage.setItem(INTRO_KEY, "1");
    } catch {
      // Storage can be blocked; the intro simply repeats next time.
    }
  };

  return (
    <AnimatePresence onExitComplete={handleExitComplete}>
      {visible && (
        <motion.div
          key="preloader"
          role="status"
          aria-label="Loading portfolio"
          className="fixed inset-0 z-[300] flex flex-col items-center justify-center overflow-hidden bg-[#08090C] px-6"
          initial={false}
          exit={reduce ? { opacity: 0 } : { y: "-100%" }}
          transition={{
            duration: reduce ? 0.15 : 0.7,
            ease: [0.76, 0, 0.24, 1],
          }}
        >
          <div
            aria-hidden="true"
            className="tech-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_center,black,transparent_72%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-[-10%] h-[420px] w-[420px] rounded-full bg-cyan/10 blur-[120px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-[-10%] h-[420px] w-[420px] rounded-full bg-lime/10 blur-[120px]"
          />

          <div className="relative flex flex-col items-center gap-6">
            <motion.div
              initial={false}
              animate={reduce ? undefined : { rotate: [0, 8, -6, 0] }}
              transition={{
                duration: 1.4,
                ease: "easeInOut",
                repeat: Infinity,
              }}
            >
              <LogoMark className="h-12 w-12" />
            </motion.div>
            <div className="text-center">
              <p className="font-display text-2xl font-extrabold uppercase tracking-[0.06em] text-ink md:text-3xl">
                Shiva Bhandari
              </p>
              <p className="mt-2.5 font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                IT Support Specialist / Melbourne, Australia
              </p>
            </div>
            <div className="preloader-bar" aria-hidden="true">
              <div className="preloader-bar-fill" />
            </div>
          </div>

          <div className="absolute inset-x-0 bottom-6 flex items-center justify-between px-6 font-mono text-[10px] uppercase tracking-[0.2em] text-muted md:bottom-8 md:px-10">
            <span>Assembling workspace</span>
            <span>Portfolio / 2026</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
