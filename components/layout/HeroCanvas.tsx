"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

const HeroNetworkScene = dynamic(
  () => import("@/components/three/HeroNetworkScene"),
  {
    ssr: false,
    loading: () => null,
  },
);

export default function HeroCanvas() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setInView(entry.isIntersecting);
      },
      { threshold: 0.02 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="absolute inset-0" aria-hidden="true">
      <HeroNetworkScene active={inView} />
    </div>
  );
}
