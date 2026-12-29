"use client";

import { useMemo, useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CloudCog,
  DatabaseBackup,
  Info,
  Laptop,
  LayoutGrid,
  MonitorSmartphone,
  Router,
  Server,
  type LucideIcon,
} from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/ui/Reveal";
import SectionDivider from "@/components/ui/SectionDivider";
import {
  infraEdges,
  infraNodes,
  type InfraNode,
  type InfraNodeId,
} from "@/data/portfolio";
import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";

const icons: Record<InfraNodeId, LucideIcon> = {
  endpoints: MonitorSmartphone,
  workstations: Laptop,
  network: Router,
  server: Server,
  backup: DatabaseBackup,
  cloud: CloudCog,
  m365: LayoutGrid,
};

const nodeById = new Map<InfraNodeId, InfraNode>(
  infraNodes.map((node) => [node.id, node]),
);

// Short labels keep node cards clean at tablet widths; the full name still
// appears in the information panel and connection chips.
const nodeLabels: Partial<Record<InfraNodeId, string>> = {
  cloud: "Cloud",
};

function edgePath(from: InfraNode, to: InfraNode) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const length = Math.hypot(dx, dy) || 1;
  const midX = (from.x + to.x) / 2;
  const midY = (from.y + to.y) / 2;
  const bow = to.x === from.x ? 24 : dx > 0 ? 26 : -26;
  const controlX = midX + (-dy / length) * bow;
  const controlY = midY + (dx / length) * bow;
  return `M ${from.x} ${from.y} Q ${controlX.toFixed(1)} ${controlY.toFixed(1)} ${to.x} ${to.y}`;
}

const edges = infraEdges
  .map((edge) => {
    const from = nodeById.get(edge.from);
    const to = nodeById.get(edge.to);
    if (!from || !to) return null;
    return {
      from: edge.from,
      to: edge.to,
      d: edgePath(from, to),
    };
  })
  .filter((edge): edge is NonNullable<typeof edge> => edge !== null);

function toneColor(tone: "lime" | "cyan") {
  return tone === "lime" ? "var(--lime)" : "var(--cyan)";
}

export default function Infrastructure() {
  const [activeId, setActiveId] = useState<InfraNodeId>("network");
  const reduce = useSafeReducedMotion();

  const active = nodeById.get(activeId) ?? infraNodes[0];
  const ActiveIcon = icons[active.id];

  const connectedIds = useMemo(() => {
    const ids = new Set<InfraNodeId>();
    for (const edge of infraEdges) {
      if (edge.from === activeId) ids.add(edge.to);
      if (edge.to === activeId) ids.add(edge.from);
    }
    return ids;
  }, [activeId]);

  const connectedNodes = infraNodes.filter((node) =>
    connectedIds.has(node.id),
  );

  return (
    <section
      id="infrastructure"
      aria-labelledby="infrastructure-heading"
      className="section overflow-hidden border-t border-[var(--line)]"
    >
      <SectionDivider />
      <div
        aria-hidden="true"
        className="dot-grid pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_70%_65%_at_50%_55%,black,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-[560px] w-[760px] -translate-x-1/2 rounded-full bg-cyan/[0.045] blur-[140px]"
      />

      <div className="wrap relative">
        <SectionHeader
          id="infrastructure-heading"
          index="05"
          label="Infrastructure explorer"
          title={
            <>
              Inside the
              <br />
              infrastructure<span className="text-lime">.</span>
            </>
          }
          description="An interactive map of the technology layers I work with. Hover, tap, or tab through each component to see how it connects. This is a portfolio concept, not a live monitoring tool."
        />

        <Reveal>
          <div className="infra-console">
            {/* Console top bar */}
            <div className="relative flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] px-5 py-4 sm:px-7">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-1.5 w-1.5 rounded-full bg-lime/80" />
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan/70" />
                  <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
                </span>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  Topology map
                  <span className="mx-2 text-muted/40">/</span>
                  <span className="text-ink/85">7 connected layers</span>
                </p>
              </div>
              <p className="inline-flex items-center gap-2 rounded-full border border-cyan/25 bg-cyan/[0.06] px-3 py-1.5 font-mono text-[9px] font-medium uppercase tracking-[0.13em] text-cyan">
                <Info className="h-3 w-3" aria-hidden="true" />
                Portfolio concept — not live monitoring
              </p>
            </div>

            {/* Desktop topology board */}
            <div
              className="infra-board hidden md:block"
              role="group"
              aria-label="Interactive infrastructure components"
            >
              <div
                aria-hidden="true"
                className="tech-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_75%_75%_at_50%_50%,black,transparent_88%)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#090c11] to-transparent"
              />

              <svg
                viewBox="0 0 1000 560"
                preserveAspectRatio="none"
                className="absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <circle
                  cx="372"
                  cy="280"
                  r="76"
                  fill="rgba(198,255,69,0.025)"
                  stroke="rgba(198,255,69,0.16)"
                />
                <circle
                  cx="372"
                  cy="280"
                  r="124"
                  fill="none"
                  stroke="rgba(245,247,250,0.09)"
                  strokeDasharray="2 8"
                />
                <circle
                  cx="612"
                  cy="290"
                  r="236"
                  fill="none"
                  stroke="rgba(245,247,250,0.07)"
                  strokeDasharray="2 10"
                />
                <circle
                  cx="864"
                  cy="312"
                  r="158"
                  fill="none"
                  stroke="rgba(72,223,255,0.11)"
                  strokeDasharray="2 9"
                />
                <g stroke="rgba(245,247,250,0.14)" strokeWidth="1" strokeLinecap="round">
                  <path d="M40 34h10M45 29v10M950 34h10M955 29v10M40 526h10M45 521v10M950 526h10M955 521v10" />
                  <path d="M500 280h8M504 276v8M720 280h8M724 276v8" opacity="0.6" />
                </g>

                {edges.map((edge) => {
                  const isActive =
                    edge.from === activeId || edge.to === activeId;
                  const fromNode = nodeById.get(edge.from);
                  const toNode = nodeById.get(edge.to);
                  const inactiveEndpoint =
                    edge.from === activeId ? toNode : fromNode;
                  const tone = toneColor(
                    isActive && active
                      ? active.tone
                      : (inactiveEndpoint?.tone ?? "cyan"),
                  );
                  const style = { "--edge-tone": tone } as CSSProperties;

                  return (
                    <g key={`${edge.from}-${edge.to}`}>
                      <path
                        d={edge.d}
                        className="infra-edge"
                        data-active={isActive}
                        data-dim={!isActive}
                        style={style}
                      />
                      {isActive && (
                        <>
                          <path
                            d={edge.d}
                            className="infra-edge-flow"
                            style={style}
                          />
                          {!reduce && (
                            <circle r="4" fill={tone}>
                              <animateMotion
                                dur="2.6s"
                                repeatCount="indefinite"
                                path={edge.d}
                              />
                            </circle>
                          )}
                        </>
                      )}
                    </g>
                  );
                })}
              </svg>

              {infraNodes.map((node) => {
                const Icon = icons[node.id];
                const isActive = node.id === activeId;
                const isConnected = connectedIds.has(node.id);
                const style = {
                  left: `${(node.x / 1000) * 100}%`,
                  top: `${(node.y / 560) * 100}%`,
                  "--node-tone": toneColor(node.tone),
                } as CSSProperties;

                return (
                  <button
                    key={node.id}
                    type="button"
                    className="infra-node"
                    style={style}
                    data-active={isActive}
                    data-dim={!isActive && !isConnected}
                    aria-pressed={isActive}
                    onPointerEnter={() => setActiveId(node.id)}
                    onFocus={() => setActiveId(node.id)}
                    onClick={() => setActiveId(node.id)}
                  >
                    <span className="infra-node-icon">
                      <Icon className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-display text-[0.86rem] font-bold leading-tight tracking-[-0.015em] text-ink [overflow-wrap:anywhere]">
                        {nodeLabels[node.id] ?? node.name}
                      </span>
                      <span className="mt-1 block font-mono text-[8px] uppercase leading-[1.4] tracking-[0.07em] text-muted">
                        {node.kicker}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Mobile component picker */}
            <div
              className="relative grid grid-cols-2 gap-2.5 px-4 pb-5 pt-5 md:hidden"
              role="group"
              aria-label="Interactive infrastructure components"
            >
              {infraNodes.map((node) => {
                const Icon = icons[node.id];
                const isActive = node.id === activeId;
                const isConnected = connectedIds.has(node.id);
                const style = {
                  "--node-tone": toneColor(node.tone),
                } as CSSProperties;

                return (
                  <button
                    key={node.id}
                    type="button"
                    className="infra-mobile-node"
                    style={style}
                    data-active={isActive}
                    aria-pressed={isActive}
                    onFocus={() => setActiveId(node.id)}
                    onClick={() => setActiveId(node.id)}
                  >
                    <span className="infra-node-icon !h-8 !w-8 !rounded-lg">
                      <Icon className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-display text-[0.8rem] font-bold leading-tight text-ink [overflow-wrap:anywhere]">
                        {nodeLabels[node.id] ?? node.name}
                      </span>
                      <span className="mt-0.5 block font-mono text-[7px] uppercase leading-tight tracking-[0.08em] text-muted">
                        {isActive
                          ? "Selected"
                          : isConnected
                            ? "Connected"
                            : node.kicker}
                      </span>
                    </span>
                  </button>
                );
              })}
              <p className="col-span-2 mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                Tap a component to trace its connections
              </p>
            </div>

            {/* Information panel */}
            <div
              className="relative border-t border-[var(--line)] bg-black/15 p-5 sm:p-6 md:p-7"
              aria-live="polite"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active.id}
                  className="grid gap-5 md:grid-cols-[0.92fr_1.08fr] md:gap-10"
                  initial={reduce ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: reduce ? 0 : 0.28, ease: "easeOut" }}
                >
                  <div>
                    <p className="font-mono text-[9px] font-medium uppercase tracking-[0.18em] text-muted">
                      <span style={{ color: toneColor(active.tone) }}>
                        Selected component
                      </span>
                    </p>
                    <div className="mt-3 flex items-start gap-3.5">
                      <span
                        className="grid h-10 w-10 flex-none place-items-center rounded-xl border"
                        style={{
                          color: toneColor(active.tone),
                          borderColor: `color-mix(in srgb, ${toneColor(active.tone)} 34%, transparent)`,
                          backgroundColor: `color-mix(in srgb, ${toneColor(active.tone)} 9%, transparent)`,
                        }}
                      >
                        <ActiveIcon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ink sm:text-2xl">
                          {active.name}
                        </h3>
                        <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                          {active.kicker}
                        </p>
                      </div>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {active.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[var(--line)] bg-white/[0.025] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.08em] text-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="md:border-l md:border-[var(--line)] md:pl-10">
                    <p className="text-sm leading-relaxed text-ink/75 sm:text-[0.95rem]">
                      {active.description}
                    </p>
                    <div className="mt-5">
                      <p className="font-mono text-[9px] font-medium uppercase tracking-[0.18em] text-muted">
                        Traces to
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {connectedNodes.map((node) => (
                          <button
                            key={node.id}
                            type="button"
                            onClick={() => setActiveId(node.id)}
                            className="rounded-full border border-[var(--line-strong)] bg-white/[0.025] px-3 py-1.5 text-[11px] font-semibold text-ink/75 transition-colors duration-300 hover:border-lime/50 hover:text-lime"
                          >
                            {node.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
