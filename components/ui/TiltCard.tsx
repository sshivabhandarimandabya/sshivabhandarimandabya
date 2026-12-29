"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}

export default function TiltCard({
  children,
  className = "",
  style,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useSafeReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);

  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [6, -6]), {
    stiffness: 180,
    damping: 22,
    mass: 0.5,
  });
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-8, 8]), {
    stiffness: 180,
    damping: 22,
    mass: 0.5,
  });

  const handleMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || event.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width;
    const relY = (event.clientY - rect.top) / rect.height;
    px.set(relX - 0.5);
    py.set(relY - 0.5);
    ref.current.style.setProperty("--mx", `${relX * 100}%`);
    ref.current.style.setProperty("--my", `${relY * 100}%`);
  };

  const handleLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <div
      ref={ref}
      className={`tilt-wrap ${className}`}
      style={style}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      <motion.div
        className="tilt-inner"
        style={reduce ? undefined : { rotateX, rotateY }}
      >
        {children}
      </motion.div>
    </div>
  );
}
