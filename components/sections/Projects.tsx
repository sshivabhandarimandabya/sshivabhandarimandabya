"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Cloud,
  DatabaseBackup,
  LayoutGrid,
  MonitorSmartphone,
  Router,
  Server,
  Sparkles,
  Terminal,
} from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/ui/Reveal";
import SectionDivider from "@/components/ui/SectionDivider";
import { GithubIcon } from "@/components/ui/SocialIcons";
import { portfolioConcept, projects, type Project } from "@/data/portfolio";
import { scrollToId } from "@/lib/scroll";
import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";

type MiniNode = {
  label: string;
  icon: typeof Cloud;
  left: number;
  top: number;
};

const miniNodes: MiniNode[] = [
  { label: "Endpoints", icon: MonitorSmartphone, left: 16, top: 27 },
  { label: "Workstations", icon: Terminal, left: 16, top: 73 },
  { label: "Router & switch", icon: Router, left: 42, top: 50 },
  { label: "Server", icon: Server, left: 64, top: 23 },
  { label: "Backup", icon: DatabaseBackup, left: 64, top: 77 },
  { label: "Azure", icon: Cloud, left: 85, top: 34 },
  { label: "Microsoft 365", icon: LayoutGrid, left: 85, top: 66 },
];

const miniEdges = [
  { d: "M16 27 Q28 36 42 50", tone: "lime", flow: true },
  { d: "M16 73 Q28 64 42 50", tone: "cyan", flow: false },
  { d: "M42 50 Q52 37 64 23", tone: "cyan", flow: false },
  { d: "M42 50 Q62 43 85 34", tone: "lime", flow: true },
  { d: "M64 23 Q70 50 64 77", tone: "cyan", flow: false },
  { d: "M64 23 Q76 43 85 66", tone: "cyan", flow: false },
  { d: "M85 34 Q90 50 85 66", tone: "lime", flow: true },
] as const;

function ConceptPreview() {
  return (
    <div className="concept-art h-full w-full min-w-0" aria-hidden="true">
      <div className="tech-grid absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_82%)]" />
      <div className="absolute -right-10 top-8 h-48 w-48 rounded-full bg-cyan/15 blur-[70px]" />
      <div className="absolute -bottom-12 left-0 h-44 w-44 rounded-full bg-lime/10 blur-[70px]" />

      <span className="absolute left-5 top-5 z-20 inline-flex items-center gap-2 rounded-full border border-lime/30 bg-[rgba(8,9,12,0.72)] px-3 py-1.5 font-mono text-[9px] font-medium uppercase tracking-[0.15em] text-lime backdrop-blur-md">
        <Sparkles className="h-3 w-3" aria-hidden="true" />
        Portfolio concept
      </span>

      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        <circle
          cx="42"
          cy="50"
          r="13"
          fill="none"
          stroke="rgba(245,247,250,0.08)"
          strokeDasharray="0.8 2"
          vectorEffect="non-scaling-stroke"
        />
        <circle
          cx="64"
          cy="50"
          r="30"
          fill="none"
          stroke="rgba(245,247,250,0.055)"
          strokeDasharray="0.8 2.4"
          vectorEffect="non-scaling-stroke"
        />
        {miniEdges.map((edge) => {
          const style = {
            "--edge-tone":
              edge.tone === "lime" ? "var(--lime)" : "var(--cyan)",
          } as React.CSSProperties;
          return (
            <g key={edge.d}>
              <path
                d={edge.d}
                className="infra-edge"
                data-active="false"
                style={{ ...style, vectorEffect: "non-scaling-stroke" }}
              />
              {edge.flow ? (
                <path
                  d={edge.d}
                  className="infra-edge-flow"
                  style={{ ...style, vectorEffect: "non-scaling-stroke" }}
                />
              ) : null}
            </g>
          );
        })}
      </svg>

      {miniNodes.map((node) => {
        const Icon = node.icon;
        return (
          <div
            key={node.label}
            className="concept-node absolute z-10 flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 rounded-lg border border-white/10 bg-[rgba(11,15,21,0.94)] px-2 py-1.5 shadow-[0_10px_24px_-12px_rgba(0,0,0,0.9)] sm:gap-2 sm:px-2.5"
            style={{ left: `${node.left}%`, top: `${node.top}%` }}
          >
            <Icon className="h-3 w-3 flex-none text-lime sm:h-3.5 sm:w-3.5" strokeWidth={1.8} />
            <span className="concept-node-label whitespace-nowrap font-display text-[8.5px] font-bold leading-none text-ink sm:text-[10px]">
              {node.label}
            </span>
          </div>
        );
      })}

      <div className="absolute inset-x-5 bottom-4 z-20 flex items-center justify-between gap-3 font-mono text-[8px] uppercase tracking-[0.16em] text-muted sm:text-[9px]">
        <span>Topology / interactive</span>
        <span>07 layers</span>
      </div>
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card group flex h-full flex-col">
      <div className="relative aspect-[16/10] overflow-hidden border-b border-[var(--line)] bg-[#0a0d13]">
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.title} preview`}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="dot-grid absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_50%_40%,rgba(72,223,255,0.12),transparent_65%)]">
            <span className="grid h-14 w-14 place-items-center rounded-2xl border border-[var(--line-strong)] bg-[rgba(8,9,12,0.65)] text-cyan">
              <Terminal className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />
            </span>
          </div>
        )}
        <span className="absolute left-4 top-4 rounded-full border border-[var(--line-strong)] bg-[rgba(8,9,12,0.72)] px-3 py-1 font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-muted backdrop-blur-md">
          {project.status}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-cyan">
          Technical project
        </p>
        <h3 className="mt-3 font-display text-[1.55rem] font-extrabold uppercase leading-[1.02] tracking-[-0.03em] text-ink">
          {project.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          {project.description}
        </p>

        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies used">
          {project.technologies.map((technology) => (
            <li
              key={technology}
              className="rounded-full border border-[var(--line)] bg-white/[0.025] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.08em] text-muted"
            >
              {technology}
            </li>
          ))}
        </ul>

        {project.demoUrl || project.githubUrl ? (
          <div className="mt-auto flex flex-wrap gap-2.5 pt-6">
            {project.demoUrl ? (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary !min-h-11 !px-4 !text-[10.5px]"
              >
                Live demo
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : null}
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost !min-h-11 !px-4 !text-[10.5px]"
              >
                <GithubIcon className="h-4 w-4" />
                Source
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  );
}

export default function Projects() {
  const reduce = useSafeReducedMotion();
  const hasProjects = projects.length > 0;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="section overflow-hidden border-t border-[var(--line)] bg-[#0a0c11]"
    >
      <SectionDivider />
      <div
        aria-hidden="true"
        className="tech-grid pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_35%,black,transparent_85%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/4 h-[440px] w-[440px] rounded-full bg-cyan/[0.05] blur-[130px]"
      />

      <div className="wrap relative">
        <SectionHeader
          id="projects-heading"
          index="06"
          label="Technical work"
          title={
            <>
              Exploring
              <br />
              technology<span className="text-cyan">.</span>
            </>
          }
          description="A growing showcase for hands-on technical work. Only real, verified projects will appear here — this space is ready for labs, infrastructure builds, and experiments as they are completed."
        />

        <Reveal>
          <article className="panel group grid grid-cols-1 overflow-hidden lg:grid-cols-[1.04fr_0.96fr]">
            <div className="relative min-h-[320px] min-w-0 sm:min-h-[380px] lg:min-h-[430px]">
              <ConceptPreview />
            </div>

            <div className="relative flex min-w-0 flex-col justify-center p-5 sm:p-8 lg:p-10 xl:p-12">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-lime/30 bg-lime/[0.07] px-3 py-1 font-mono text-[9px] font-medium uppercase tracking-[0.15em] text-lime">
                  Featured demonstration
                </span>
                <span className="rounded-full border border-[var(--line)] bg-white/[0.025] px-3 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                  Not client work
                </span>
              </div>

              <h3 className="mt-5 break-words font-display text-[clamp(1.6rem,8vw,2rem)] font-extrabold uppercase leading-[0.94] tracking-[-0.04em] text-ink sm:text-4xl xl:text-[2.9rem]">
                {portfolioConcept.title}
              </h3>
              <p className="mt-4 max-w-[34rem] text-[0.95rem] leading-relaxed text-muted">
                {portfolioConcept.description}
              </p>

              <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies used">
                {portfolioConcept.technologies.map((technology) => (
                  <li
                    key={technology}
                    className="rounded-full border border-[var(--line)] bg-white/[0.025] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.08em] text-muted"
                  >
                    {technology}
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#infrastructure"
                  onClick={(event) => {
                    event.preventDefault();
                    scrollToId("infrastructure");
                  }}
                  className="btn btn-cyan w-full !px-4 !text-[11px] sm:w-auto sm:!px-6 sm:!text-[0.8125rem]"
                >
                  Explore the diagram
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <span className="font-mono text-[9px] uppercase tracking-[0.13em] text-muted">
                  Interactive · No live data
                </span>
              </div>
            </div>
          </article>
        </Reveal>

        {hasProjects ? (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <motion.div
                key={project.slug}
                layout
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: reduce ? 0 : 0.65,
                  delay: reduce ? 0 : index * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="h-full"
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </div>
        ) : null}

        <Reveal delay={0.08}>
          <div className="relative mt-6 overflow-hidden rounded-[24px] border border-dashed border-[rgba(245,247,250,0.16)] bg-[rgba(13,16,22,0.55)] p-6 sm:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-lime/[0.05] blur-[80px]"
            />
            <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between sm:gap-10">
              <div className="flex items-start gap-4">
                <span className="relative grid h-14 w-14 flex-none place-items-center rounded-2xl border border-[var(--line-strong)] bg-[rgba(8,9,12,0.6)] text-lime">
                  <Sparkles
                    className={`h-6 w-6 ${reduce ? "" : "cap-anim cap-pulse"}`}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </span>
                <div>
                  <p className="font-mono text-[9px] font-medium uppercase tracking-[0.18em] text-muted">
                    Showcase ready
                  </p>
                  <h3 className="mt-2 font-display text-[1.65rem] font-extrabold uppercase leading-[0.98] tracking-[-0.035em] text-ink sm:text-3xl">
                    More technical projects
                    <br className="hidden sm:block" /> coming soon
                    <span className="text-lime">.</span>
                  </h3>
                </div>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-muted sm:text-right">
                Lab builds, automation scripts, and infrastructure write-ups
                will be added here as they are completed. Each entry will
                include the tools used, what I built, and links to the code or
                a live demo.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
