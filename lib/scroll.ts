import type Lenis from "lenis";

let lenisInstance: Lenis | null = null;

export function setLenis(instance: Lenis | null) {
  lenisInstance = instance;
}

export function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function scrollToId(id: string) {
  if (typeof window === "undefined") return;
  const target = document.getElementById(id);
  if (!target) return;

  if (lenisInstance) {
    // Lenis respects the CSS scroll-padding-top that clears the fixed nav.
    lenisInstance.scrollTo(target, { offset: 0, duration: 1.2 });
  } else {
    target.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
      block: "start",
    });
  }

  if (window.location.hash !== `#${id}`) {
    window.history.replaceState(null, "", `#${id}`);
  }
}

export function lockScroll(locked: boolean) {
  if (typeof document === "undefined") return;
  document.documentElement.classList.toggle("scroll-locked", locked);

  if (!lenisInstance) return;
  if (locked) lenisInstance.stop();
  else lenisInstance.start();
}
