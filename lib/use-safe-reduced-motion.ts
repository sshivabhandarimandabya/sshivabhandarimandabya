"use client";

import { useEffect, useState } from "react";

/**
 * Reads prefers-reduced-motion after mount so server and client render the
 * same initial markup. This avoids hydration mismatches in reduced-motion mode
 * and avoids Framer Motion's reduced-motion dev warning.
 */
export function useSafeReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return reduced;
}
