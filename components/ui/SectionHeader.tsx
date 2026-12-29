import type { ReactNode } from "react";
import Reveal from "@/components/ui/Reveal";

interface SectionHeaderProps {
  id: string;
  index: string;
  label: string;
  title: ReactNode;
  description?: ReactNode;
  className?: string;
}

export default function SectionHeader({
  id,
  index,
  label,
  title,
  description,
  className = "",
}: SectionHeaderProps) {
  return (
    <div className={`section-head ${className}`}>
      <Reveal>
        <p className="eyebrow">
          <span className="text-lime">{index}</span>
          <span className="eyebrow-rule" aria-hidden="true" />
          <span>{label}</span>
        </p>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 id={id} className="section-title mt-5">
          {title}
        </h2>
      </Reveal>
      {description ? (
        <Reveal delay={0.14}>
          <div className="mt-6 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
            {description}
          </div>
        </Reveal>
      ) : null}
    </div>
  );
}
