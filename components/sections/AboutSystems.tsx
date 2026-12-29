"use client";

import { useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Cloud,
  DatabaseBackup,
  KeyRound,
  MonitorSmartphone,
  Network,
  type LucideIcon,
} from "lucide-react";
import { aboutLayers } from "@/data/portfolio";
import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";

const icons: Record<string, LucideIcon> = {
  identity: KeyRound,
  cloud: Cloud,
  network: Network,
  endpoints: MonitorSmartphone,
  recovery: DatabaseBackup,
};

const CENTER_X = 50;
const CENTER_Y = 48.5;
const RADIUS = 36;

export default function AboutSystems() {
  const [selected, setSelected] = useState(aboutLayers[0].id);
  const reduce = useSafeReducedMotion();
  const active =
    aboutLayers.find((layer) => layer.id === selected) ?? aboutLayers[0];
  const ActiveIcon = icons[active.id] ?? KeyRound;
  const activeIndex = aboutLayers.findIndex((layer) => layer.id === active.id);

  return (
    <div className="panel noise relative overflow-hidden p-4 sm:p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40 tech-grid-sm [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-cyan/10 blur-[80px]"
      />

      <div className="relative flex items-center justify-between gap-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
          <span className="text-lime">Systems</span> map
        </p>
        <p className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-black/25 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
          <span className="pulse-dot !h-1.5 !w-1.5" aria-hidden="true" />
          Hover or tap a layer
        </p>
      </div>

      <div className="orbit-stage my-2 sm:my-3">
        <div className="orbit-ring orbit-ring--outer" aria-hidden="true" />
        <div className="orbit-ring orbit-ring--mid" aria-hidden="true" />
        <div className="orbit-ring orbit-ring--inner" aria-hidden="true" />

        <svg
          viewBox="0 0 100 100"
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          {aboutLayers.map((layer) => {
            const angle = (layer.angle * Math.PI) / 180;
            const x2 = CENTER_X + Math.cos(angle) * RADIUS;
            const y2 = CENTER_Y + Math.sin(angle) * RADIUS;
            const isActive = layer.id === active.id;
            const tone = layer.tone === "lime" ? "#C6FF45" : "#48DFFF";
            return (
              <g key={layer.id}>
                <line
                  x1={CENTER_X}
                  y1={CENTER_Y}
                  x2={x2}
                  y2={y2}
                  stroke={isActive ? tone : "rgba(245,247,250,0.14)"}
                  strokeWidth={isActive ? 0.4 : 0.25}
                  strokeDasharray={isActive ? "1.6 1.8" : undefined}
                  style={{
                    transition: "stroke 0.3s ease, stroke-width 0.3s ease",
                    filter: isActive
                      ? `drop-shadow(0 0 3px ${tone})`
                      : undefined,
                  }}
                />
                {isActive ? (
                  <circle
                    cx={CENTER_X}
                    cy={CENTER_Y}
                    r="1"
                    fill={tone}
                    opacity="0.9"
                  />
                ) : null}
              </g>
            );
          })}
        </svg>

        <div className="orbit-core">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active.id}
              className="flex flex-col items-center px-3"
              initial={reduce ? false : { opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
              transition={{ duration: reduce ? 0 : 0.26, ease: "easeOut" }}
            >
              <ActiveIcon
                className="h-6 w-6"
                style={{
                  color: active.tone === "lime" ? "var(--lime)" : "var(--cyan)",
                }}
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <span className="mt-2 font-display text-lg font-extrabold uppercase tracking-[-0.02em] text-ink sm:text-xl">
                {active.label}
              </span>
              <span className="mt-0.5 font-mono text-[8px] uppercase tracking-[0.18em] text-muted">
                Layer {String(activeIndex + 1).padStart(2, "0")}
              </span>
            </motion.div>
          </AnimatePresence>
        </div>

        {aboutLayers.map((layer) => {
          const angle = (layer.angle * Math.PI) / 180;
          const left = CENTER_X + Math.cos(angle) * RADIUS;
          const top = CENTER_Y + Math.sin(angle) * RADIUS;
          const Icon = icons[layer.id] ?? KeyRound;
          const isActive = layer.id === active.id;
          const style = {
            left: `${left}%`,
            top: `${top}%`,
            "--node-tone": layer.tone === "lime" ? "var(--lime)" : "var(--cyan)",
          } as CSSProperties;

          return (
            <button
              key={layer.id}
              type="button"
              className="orbit-node"
              style={style}
              aria-pressed={isActive}
              aria-label={`Show ${layer.title} layer`}
              onPointerEnter={() => setSelected(layer.id)}
              onFocus={() => setSelected(layer.id)}
              onClick={() => setSelected(layer.id)}
            >
              <span className="orbit-node-icon">
                <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
              </span>
              <span className="orbit-node-label">{layer.label}</span>
            </button>
          );
        })}
      </div>

      <div
        className="relative border-t border-[var(--line)] pt-4 sm:pt-5"
        aria-live="polite"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active.id}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: reduce ? 0 : 0.25, ease: "easeOut" }}
          >
            <div className="flex items-center gap-3">
              <span
                className="h-1.5 w-1.5 rounded-[2px]"
                style={{
                  backgroundColor:
                    active.tone === "lime" ? "var(--lime)" : "var(--cyan)",
                }}
                aria-hidden="true"
              />
              <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-ink sm:text-2xl">
                {active.title}
              </h3>
            </div>
            <p className="mt-2 min-h-[4.5rem] text-sm leading-relaxed text-muted">
              {active.summary}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
