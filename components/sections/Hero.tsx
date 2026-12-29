"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import HeroCanvas from "@/components/layout/HeroCanvas";
import Magnetic from "@/components/ui/Magnetic";
import { experiences, heroContent } from "@/data/portfolio";
import { scrollToId } from "@/lib/scroll";
import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const reduce = useSafeReducedMotion();
  const currentRole = experiences.find((role) => role.current);

  const container: Variants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: reduce ? 0 : 0.11,
        delayChildren: reduce ? 0 : 0.16,
      },
    },
  };

  const lineReveal: Variants = {
    hidden: { y: reduce ? "0%" : "114%" },
    show: {
      y: "0%",
      transition: { duration: reduce ? 0 : 1.05, ease: EASE },
    },
  };

  const fadeUp: Variants = {
    hidden: reduce ? { opacity: 1 } : { opacity: 0, y: 22 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0 : 0.8, ease: EASE },
    },
  };

  const lineLabels = [
    heroContent.headline[0],
    heroContent.headline[1],
  ];

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative flex min-h-[100svh] flex-col overflow-hidden pt-[var(--nav-h)]"
    >
      {/* Cinematic background layer */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <div className="hero-atmosphere absolute inset-0" />
        <div className="tech-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_78%_72%_at_54%_46%,black,transparent_82%)]" />
        <div className="absolute inset-0 opacity-70 lg:opacity-100">
          <HeroCanvas />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#08090C] via-[#08090C]/65 to-transparent lg:via-[#08090C]/30" />
        <div className="hero-fade-bottom absolute inset-x-0 bottom-0 h-44" />
        <div className="absolute -right-32 top-1/4 h-[520px] w-[520px] rounded-full bg-cyan/[0.055] blur-[130px]" />
      </div>

      <motion.div
        className="wrap relative z-10 flex flex-1 flex-col"
        variants={container}
        initial={reduce ? false : "hidden"}
        animate="show"
      >
        {/* Label + professional status */}
        <motion.div
          variants={fadeUp}
          className="flex flex-col items-start gap-3 pt-7 sm:flex-row sm:items-center sm:justify-between sm:gap-6 md:pt-9"
        >
          <p className="eyebrow !gap-2.5 !text-[9.5px] !tracking-[0.14em] text-ink/80 sm:!text-[10.5px]">
            <span className="pulse-dot" aria-hidden="true" />
            {heroContent.statusLabel}
          </p>

          {currentRole ? (
            <div className="panel-soft inline-flex max-w-full items-center gap-2.5 rounded-full px-3.5 py-2">
              <span className="pulse-dot" aria-hidden="true" />
              <span className="font-mono text-[9px] uppercase leading-relaxed tracking-[0.1em] text-muted sm:text-[10px] sm:tracking-[0.14em]">
                <span className="text-lime">Current role</span>
                <span className="mx-2 text-muted/50">/</span>
                <span className="text-ink/90">IT Support Specialist</span>
              </span>
            </div>
          ) : null}
        </motion.div>

        {/* Main hero content */}
        <div className="flex flex-1 flex-col justify-center pb-10 pt-10 sm:pt-12 md:pb-14 md:pt-8">
          <h1
            className="hero-title text-ink"
            aria-label="Technology should just work."
          >
            {lineLabels.map((line) => (
              <span className="hero-line" key={line} aria-hidden="true">
                <motion.span variants={lineReveal} className="hero-line-inner">
                  {line}
                </motion.span>
              </span>
            ))}
            <span className="hero-line" aria-hidden="true">
              <motion.span
                variants={lineReveal}
                className="hero-line-inner hero-title-glow text-lime"
              >
                WORK<span className="text-cyan">.</span>
              </motion.span>
            </span>
          </h1>

          <div className="mt-7 flex max-w-[36rem] flex-col gap-7 sm:mt-8 md:mt-9">
            <motion.p
              variants={fadeUp}
              className="text-[0.975rem] leading-relaxed text-ink/70 sm:text-lg sm:leading-relaxed"
            >
              {heroContent.intro}
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="flex flex-wrap items-center gap-3"
            >
              <Magnetic strength={8}>
                <a
                  href="#experience"
                  onClick={(event) => {
                    event.preventDefault();
                    scrollToId("experience");
                  }}
                  className="btn btn-primary w-full sm:w-auto"
                >
                  {heroContent.primaryCta}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </Magnetic>
              <Magnetic strength={8}>
                <a
                  href="#contact"
                  onClick={(event) => {
                    event.preventDefault();
                    scrollToId("contact");
                  }}
                  className="btn btn-ghost w-full sm:w-auto"
                >
                  {heroContent.secondaryCta}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </Magnetic>
            </motion.div>
          </div>
        </div>

        {/* Bottom rail */}
        <motion.div
          variants={fadeUp}
          className="flex items-end justify-between gap-6 pb-6 md:pb-8"
        >
          <button
            type="button"
            onClick={() => scrollToId("about")}
            className="group inline-flex items-center gap-4 text-left"
            aria-label="Scroll to the About section"
          >
            <span className="scroll-rail" aria-hidden="true" />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted transition-colors duration-300 group-hover:text-ink">
              Scroll to explore
            </span>
          </button>

          <ul className="hidden items-center gap-6 md:flex" aria-label="Core domains">
            {heroContent.domains.map((domain, index) => (
              <li
                key={domain}
                className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted"
              >
                <span
                  className={`h-1.5 w-1.5 rounded-[2px] ${
                    index % 2 === 0 ? "bg-lime" : "bg-cyan"
                  }`}
                  aria-hidden="true"
                />
                {domain}
              </li>
            ))}
          </ul>
        </motion.div>
      </motion.div>
    </section>
  );
}
