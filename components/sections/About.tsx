import {
  Clock,
  Compass,
  GraduationCap,
  Headset,
  MapPin,
  MessageSquare,
  RefreshCw,
  ScanLine,
  Users,
  type LucideIcon,
} from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/ui/Reveal";
import SectionDivider from "@/components/ui/SectionDivider";
import AboutSystems from "@/components/sections/AboutSystems";
import { aboutContent, siteConfig } from "@/data/portfolio";

const qualityIcons: LucideIcon[] = [
  ScanLine,
  Headset,
  RefreshCw,
  MessageSquare,
  Users,
  Clock,
  Compass,
];

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="section overflow-hidden border-t border-[var(--line)]"
    >
      <SectionDivider />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/4 h-[440px] w-[440px] rounded-full bg-lime/[0.04] blur-[120px]"
      />

      <div className="wrap relative">
        <SectionHeader
          id="about-heading"
          index="01"
          label="Profile"
          title={
            <>
              Behind the
              <br />
              systems<span className="text-lime">.</span>
            </>
          }
        />

        <div className="grid items-start gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14 xl:gap-20">
          <div>
            <Reveal>
              <p className="max-w-[39rem] text-lg leading-relaxed text-ink/85 md:text-[1.3rem] md:leading-[1.6]">
                {aboutContent.intro[0]}
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-6 max-w-[39rem] text-base leading-relaxed text-muted md:text-[1.05rem] md:leading-relaxed">
                {aboutContent.intro[1]}
              </p>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="mt-10">
                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-muted">
                  How I work
                </p>
                <ul className="mt-4 grid gap-x-8 sm:grid-cols-2">
                  {aboutContent.qualities.map((quality, index) => {
                    const Icon = qualityIcons[index] ?? ScanLine;
                    return (
                      <li
                        key={quality}
                        className="group flex items-center gap-3 border-b border-[var(--line)] py-3.5 text-[0.9375rem] font-semibold text-ink/85 transition-colors duration-300 hover:text-ink"
                      >
                        <span className="grid h-7 w-7 flex-none place-items-center rounded-lg border border-[var(--line)] bg-white/[0.025] text-lime transition-colors duration-300 group-hover:border-lime/40">
                          <Icon
                            className="h-3.5 w-3.5"
                            strokeWidth={1.7}
                            aria-hidden="true"
                          />
                        </span>
                        {quality}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="mt-9 grid gap-4 sm:grid-cols-2">
                <div className="panel-soft rounded-2xl p-5">
                  <div className="flex items-start gap-3.5">
                    <span className="grid h-10 w-10 flex-none place-items-center rounded-xl border border-cyan/25 bg-cyan/[0.08] text-cyan">
                      <MapPin className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                        Based in
                      </p>
                      <p className="mt-1 font-display text-lg font-bold leading-snug tracking-[-0.01em] text-ink">
                        {siteConfig.location}
                      </p>
                      <p className="mt-1 text-xs text-muted">
                        AEST / AEDT · Australia
                      </p>
                    </div>
                  </div>
                </div>

                <div className="panel-soft rounded-2xl p-5">
                  <div className="flex items-start gap-3.5">
                    <span className="grid h-10 w-10 flex-none place-items-center rounded-xl border border-lime/25 bg-lime/[0.08] text-lime">
                      <GraduationCap
                        className="h-5 w-5"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                    </span>
                    <div>
                      <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                        Education · {siteConfig.education.year}
                      </p>
                      <p className="mt-1 font-display text-lg font-bold leading-snug tracking-[-0.01em] text-ink">
                        {siteConfig.education.degree}
                      </p>
                      <p className="mt-1 text-xs text-muted">
                        {siteConfig.education.institution}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:sticky lg:top-28">
            <AboutSystems />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
