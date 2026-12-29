"use client";

import { useMemo, useState, type CSSProperties, type MouseEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/ui/Reveal";
import SectionDivider from "@/components/ui/SectionDivider";
import TechIcon from "@/components/ui/TechIcon";
import {
  skillCategories,
  skills,
  type Skill,
  type SkillCategoryId,
} from "@/data/portfolio";
import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";

type FilterId = "all" | SkillCategoryId;

const filters: { id: FilterId; label: string; shortLabel: string }[] = [
  { id: "all", label: "All skills", shortLabel: "All skills" },
  ...skillCategories.map((category) => ({
    id: category.id as FilterId,
    label: category.label,
    shortLabel: category.shortLabel,
  })),
];

function categoryFor(id: SkillCategoryId) {
  return skillCategories.find((category) => category.id === id);
}

function SkillCard({
  skill,
  index,
  onMove,
}: {
  skill: Skill;
  index: number;
  onMove: (event: MouseEvent<HTMLElement>) => void;
}) {
  const category = categoryFor(skill.category);
  const tone = index % 3 === 0 ? "var(--cyan)" : "var(--lime)";
  const style = { "--tile-tone": tone } as CSSProperties;

  return (
    <article
      className="skill-card group flex h-full items-center gap-3 p-3 sm:gap-4 sm:p-4"
      style={style}
      onMouseMove={onMove}
    >
      <span className="skill-icon-tile relative z-10 !h-10 !w-10 sm:!h-11 sm:!w-11">
        <TechIcon name={skill.icon} className="h-5 w-5 sm:h-6 sm:w-6" />
      </span>
      <span className="relative z-10 flex min-w-0 flex-col">
        <span className="font-display text-[0.82rem] font-bold leading-snug tracking-[-0.01em] text-ink [overflow-wrap:anywhere] sm:text-[0.95rem]">
          {skill.name}
        </span>
        <span className="mt-1 font-mono text-[8px] uppercase tracking-[0.12em] text-muted sm:text-[9px]">
          {category?.shortLabel}
        </span>
      </span>
    </article>
  );
}

export default function Skills() {
  const [filter, setFilter] = useState<FilterId>("all");
  const reduce = useSafeReducedMotion();

  const filtered = useMemo(
    () =>
      filter === "all"
        ? skills
        : skills.filter((skill) => skill.category === filter),
    [filter],
  );

  const handleMove = (event: MouseEvent<HTMLElement>) => {
    const target = event.currentTarget;
    const rect = target.getBoundingClientRect();
    target.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    target.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  const activeCategory = filters.find((item) => item.id === filter);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="section overflow-hidden border-t border-[var(--line)] bg-[#0a0c11]"
    >
      <SectionDivider />
      <div
        aria-hidden="true"
        className="tech-grid pointer-events-none absolute inset-0 opacity-35 [mask-image:linear-gradient(to_bottom,black,transparent_65%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-10 h-[460px] w-[460px] rounded-full bg-cyan/[0.055] blur-[130px]"
      />

      <div className="wrap relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-14">
          <SectionHeader
            className="!mb-0"
            id="skills-heading"
            index="02"
            label="Technology stack"
            title={
              <>
                My tech stack<span className="text-cyan">.</span>
              </>
            }
            description="Tools and platforms I work with across end-user support, identity, cloud, networking, virtualization, and hardware. No scores or ratings — just the stack."
          />
          <Reveal delay={0.12} className="hidden pb-1 lg:block">
            <div className="flex items-center gap-3 rounded-2xl border border-[var(--line)] bg-[rgba(13,16,22,0.6)] px-4 py-3">
              <span className="font-display text-3xl font-extrabold leading-none text-lime">
                {String(skills.length).padStart(2, "0")}
              </span>
              <span className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-muted">
                Tools
                <br />
                listed
              </span>
              <span className="mx-1 h-8 w-px bg-[var(--line)]" aria-hidden="true" />
              <span className="font-display text-3xl font-extrabold leading-none text-ink">
                {String(skillCategories.length).padStart(2, "0")}
              </span>
              <span className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-muted">
                Core
                <br />
                categories
              </span>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div
            className="mt-9 flex flex-wrap gap-2"
            role="group"
            aria-label="Filter skills by category"
          >
            {filters.map((item) => {
              const count =
                item.id === "all"
                  ? skills.length
                  : skills.filter((skill) => skill.category === item.id).length;
              return (
                <button
                  key={item.id}
                  type="button"
                  className="filter-tab"
                  aria-pressed={filter === item.id}
                  onClick={() => setFilter(item.id)}
                >
                  <span className="sm:hidden">{item.shortLabel}</span>
                  <span className="hidden sm:inline">{item.label}</span>
                  <span className="filter-count">{String(count).padStart(2, "0")}</span>
                </button>
              );
            })}
          </div>
          <p className="sr-only" role="status" aria-live="polite">
            Showing {filtered.length}{" "}
            {filtered.length === 1 ? "skill" : "skills"}
            {activeCategory && activeCategory.id !== "all"
              ? ` in ${activeCategory.label}`
              : ""}
            .
          </p>
        </Reveal>

        <motion.ul
          layout
          className="mt-7 grid grid-cols-2 gap-2.5 sm:gap-4 md:grid-cols-3 xl:grid-cols-4"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {filtered.map((skill, index) => (
              <motion.li
                key={skill.name}
                layout
                initial={reduce ? false : { opacity: 0, scale: 0.96, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                transition={{
                  duration: reduce ? 0 : 0.38,
                  ease: [0.22, 1, 0.36, 1],
                  layout: { type: "spring", stiffness: 340, damping: 32 },
                }}
                className="h-full"
              >
                <SkillCard skill={skill} index={index} onMove={handleMove} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
}
