"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Building2, ChevronDown } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/ui/Reveal";
import SectionDivider from "@/components/ui/SectionDivider";
import { experiences, type Experience as ExperienceItem } from "@/data/portfolio";
import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";

function ExperienceCard({
  item,
  index,
}: {
  item: ExperienceItem;
  index: number;
}) {
  const [open, setOpen] = useState(index === 0);
  const reduce = useSafeReducedMotion();
  const panelId = `experience-panel-${item.id}`;
  const panelCount = String(item.responsibilities.length).padStart(2, "0");

  return (
    <article className="exp-card p-5 sm:p-7">
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          {item.current ? (
            <span className="inline-flex items-center gap-2 rounded-full border border-lime/30 bg-lime/[0.08] px-3 py-1 font-mono text-[9px] font-medium uppercase tracking-[0.16em] text-lime">
              <span className="pulse-dot !h-1.5 !w-1.5" aria-hidden="true" />
              Current role
            </span>
          ) : (
            <span className="inline-flex items-center rounded-full border border-[var(--line)] bg-white/[0.025] px-3 py-1 font-mono text-[9px] font-medium uppercase tracking-[0.16em] text-muted">
              Previous role
            </span>
          )}
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted md:hidden">
            {item.period}
          </span>
        </div>

        <div>
          <h3 className="font-display text-[1.6rem] font-extrabold uppercase leading-[0.98] tracking-[-0.035em] text-ink sm:text-3xl xl:text-[2.3rem]">
            {item.role}
          </h3>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm">
            <span className="inline-flex items-center gap-2 font-medium text-ink/80">
              <Building2
                className="h-4 w-4 flex-none text-cyan"
                strokeWidth={1.7}
                aria-hidden="true"
              />
              {item.company}
            </span>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.12em] text-muted md:inline-flex md:items-center md:gap-2">
              <span className="text-muted/45" aria-hidden="true">
                /
              </span>
              {panelCount} responsibilities
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] pt-5">
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls={panelId}
            className="group inline-flex items-center gap-2.5 rounded-full border border-[var(--line-strong)] bg-white/[0.025] px-4 py-2.5 text-[0.72rem] font-extrabold uppercase tracking-[0.09em] text-ink transition-colors duration-300 hover:border-lime/50 hover:text-lime"
          >
            {open ? "Hide responsibilities" : "View responsibilities"}
            <motion.span
              animate={{ rotate: open ? 180 : 0 }}
              transition={{ duration: reduce ? 0 : 0.3, ease: "easeOut" }}
              className="grid place-items-center"
              aria-hidden="true"
            >
              <ChevronDown className="h-4 w-4" />
            </motion.span>
          </button>
          <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
            {item.current ? "Active position" : "Completed position"}
          </span>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="panel"
            id={panelId}
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{
              duration: reduce ? 0 : 0.45,
              ease: [0.22, 1, 0.36, 1],
              opacity: { duration: reduce ? 0 : 0.3 },
            }}
            className="overflow-hidden"
          >
            <ul className="mt-5 border-t border-[var(--line)] pt-2 xl:columns-2 xl:gap-x-10">
              {item.responsibilities.map((responsibility) => (
                <li
                  key={responsibility}
                  className="flex break-inside-avoid items-start gap-3 border-b border-[var(--line)] py-3 text-sm leading-relaxed text-ink/75 last:border-b-0"
                >
                  <span
                    className="mt-[0.48rem] h-1.5 w-1.5 flex-none rounded-[2px] bg-lime"
                    aria-hidden="true"
                  />
                  <span>{responsibility}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}

export default function Experience() {
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const reduce = useSafeReducedMotion();

  useLayoutEffect(() => {
    const progress = progressRef.current;
    const track = trackRef.current;
    if (!progress || !track) return;

    if (reduce) {
      gsap.set(progress, { scaleY: 1 });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      gsap.fromTo(
        progress,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: track,
            start: "top 68%",
            end: "bottom 62%",
            scrub: 0.5,
          },
        },
      );
    }, track);

    return () => context.revert();
  }, [reduce]);

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="section overflow-hidden border-t border-[var(--line)]"
    >
      <SectionDivider />
      <div
        aria-hidden="true"
        className="tech-grid pointer-events-none absolute inset-0 opacity-25 [mask-image:linear-gradient(to_bottom,transparent,black_35%,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 bottom-10 h-[420px] w-[420px] rounded-full bg-cyan/[0.05] blur-[130px]"
      />

      <div className="wrap relative">
        <SectionHeader
          id="experience-heading"
          index="03"
          label="Career path"
          title={
            <>
              Experience that
              <br />
              builds trust<span className="text-lime">.</span>
            </>
          }
          description="Hands-on support experience across end users, Microsoft systems, cloud services, networks, and infrastructure."
        />

        <div ref={trackRef} className="relative">
          <div className="timeline-rail" aria-hidden="true">
            <div ref={progressRef} className="timeline-progress" />
          </div>

          <ol className="space-y-8 md:space-y-12">
            {experiences.map((item, index) => (
              <li
                key={item.id}
                className="grid grid-cols-[26px_minmax(0,1fr)] items-start gap-x-4 md:grid-cols-[190px_72px_minmax(0,1fr)] md:gap-x-0"
              >
                <div className="hidden pt-1 text-right md:block">
                  <p className="font-display text-lg font-bold tracking-[-0.01em] text-ink xl:text-xl">
                    {item.end === "Present" ? "Now" : item.end}
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                    {item.period}
                  </p>
                  <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                    Position {String(index + 1).padStart(2, "0")}
                  </p>
                </div>

                <div className="relative flex justify-start md:justify-center">
                  <span
                    className="timeline-node mt-5"
                    data-current={item.current}
                    aria-hidden="true"
                  />
                </div>

                <div className="min-w-0">
                  <Reveal delay={index * 0.07}>
                    <ExperienceCard item={item} index={index} />
                  </Reveal>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
