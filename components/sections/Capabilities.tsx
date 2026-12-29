import type { CSSProperties } from "react";
import {
  CloudCog,
  Cpu,
  DatabaseBackup,
  KeyRound,
  MonitorSmartphone,
  Network,
  type LucideIcon,
} from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/ui/Reveal";
import SectionDivider from "@/components/ui/SectionDivider";
import TiltCard from "@/components/ui/TiltCard";
import CapabilityArt from "@/components/ui/CapabilityArt";
import { capabilities, type CapabilityIcon } from "@/data/portfolio";

const icons: Record<CapabilityIcon, LucideIcon> = {
  support: MonitorSmartphone,
  identity: KeyRound,
  cloud: CloudCog,
  network: Network,
  backup: DatabaseBackup,
  hardware: Cpu,
};

const focusAreas: Record<string, string[]> = {
  support: ["End users", "Hardware", "Ticketing"],
  identity: ["Microsoft 365", "Active Directory", "Onboarding"],
  cloud: ["Azure", "Azure AD", "Hybrid"],
  network: ["TCP/IP", "DNS", "Remote access"],
  backup: ["Hyper-V", "Backups", "Recovery"],
  hardware: ["Upgrades", "Printers", "Maintenance"],
};

export default function Capabilities() {
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="section overflow-hidden border-t border-[var(--line)] bg-[#0a0c11]"
    >
      <SectionDivider />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-1/4 h-[500px] w-[500px] rounded-full bg-lime/[0.04] blur-[140px]"
      />

      <div className="wrap relative">
        <SectionHeader
          id="capabilities-heading"
          index="04"
          label="Capabilities"
          title={
            <>
              What I bring
              <br />
              to the table<span className="text-cyan">.</span>
            </>
          }
          description="Six areas where I help people and systems work better — from the first support ticket to the infrastructure behind it."
        />

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {capabilities.map((capability, index) => {
            const Icon = icons[capability.icon];
            const tone =
              capability.tone === "lime" ? "var(--lime)" : "var(--cyan)";
            const style = { "--cap-tone": tone } as CSSProperties;
            const focus = focusAreas[capability.id] ?? [];

            return (
              <Reveal
                key={capability.id}
                delay={(index % 3) * 0.07}
                className="h-full min-w-0"
              >
                <TiltCard className="h-full min-w-0" style={style}>
                  <article className="cap-card" aria-labelledby={`cap-${capability.id}`}>
                    <div className="cap-art" aria-hidden="true">
                      <CapabilityArt name={capability.icon} />
                      <span className="absolute left-5 top-4 font-mono text-[10px] font-medium tracking-[0.18em] text-muted">
                        /{capability.number}
                      </span>
                    </div>

                    <div className="relative z-10 flex flex-1 flex-col p-5 sm:p-7">
                      <div className="flex items-start justify-between gap-3 sm:gap-4">
                        <div className="min-w-0 flex-1">
                          <p
                            className="font-mono text-[9px] font-medium uppercase tracking-[0.2em]"
                            style={{ color: tone }}
                          >
                            Capability {capability.number}
                          </p>
                          <h3
                            id={`cap-${capability.id}`}
                            className="mt-3 max-w-[17rem] font-display text-[1.18rem] font-extrabold uppercase leading-[1.03] tracking-[-0.03em] text-ink [overflow-wrap:anywhere] min-[380px]:text-[1.42rem] sm:text-[1.58rem]"
                          >
                            {capability.title}
                          </h3>
                        </div>
                        <span className="grid h-10 w-10 flex-none place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-[color:var(--cap-tone)] sm:h-11 sm:w-11">
                          <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                        </span>
                      </div>

                      <p className="mt-4 text-[0.9375rem] leading-relaxed text-muted">
                        {capability.description}
                      </p>

                      <div className="mt-auto flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-[var(--line)] pt-5 text-[9px] font-medium uppercase tracking-[0.14em] text-muted">
                        {focus.map((item, focusIndex) => (
                          <span key={item} className="inline-flex items-center gap-2.5">
                            {focusIndex > 0 ? (
                              <span className="h-1 w-1 rounded-full bg-muted/35" aria-hidden="true" />
                            ) : null}
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
