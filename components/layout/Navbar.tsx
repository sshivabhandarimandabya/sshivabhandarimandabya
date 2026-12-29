"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, MapPin, X } from "lucide-react";
import { navItems, siteConfig } from "@/data/portfolio";
import { lockScroll, scrollToId } from "@/lib/scroll";
import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";
import LogoMark from "@/components/ui/LogoMark";

// Use DOM order so the active section is the last one above the probe line.
// Infrastructure sits between Capabilities and Projects and maps to Capabilities.
const observedSections = (() => {
  const ids = navItems.map((item) => item.id);
  const projectsIndex = ids.indexOf("projects");
  return projectsIndex === -1
    ? ids
    : [
        ...ids.slice(0, projectsIndex),
        "infrastructure",
        ...ids.slice(projectsIndex),
      ];
})();

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const reduce = useSafeReducedMotion();

  useEffect(() => {
    let cancelled = false;
    let frame = 0;

    const measure = () => {
      if (cancelled) return;
      setScrolled(window.scrollY > 24);
      if (window.innerHeight <= 0) return;

      const probe = window.scrollY + window.innerHeight * 0.34;
      let current = "home";
      for (const id of observedSections) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= probe) current = id;
      }
      setActive(current === "infrastructure" ? "capabilities" : current);
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        measure();
      });
    };

    // Measure after the first paint, after the intro overlay leaves, and when
    // fonts finish loading. This avoids a stale reading while the page settles.
    measure();
    const firstPaint = window.requestAnimationFrame(() => {
      measure();
      window.requestAnimationFrame(measure);
    });
    const timers = [window.setTimeout(measure, 300), window.setTimeout(measure, 1400)];

    const onIntroDone = () => measure();
    const onLoad = () => measure();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("load", onLoad);
    window.addEventListener("sb:intro-done", onIntroDone);
    document.fonts?.ready.then(measure).catch(() => undefined);

    return () => {
      cancelled = true;
      if (frame) window.cancelAnimationFrame(frame);
      window.cancelAnimationFrame(firstPaint);
      timers.forEach((timer) => window.clearTimeout(timer));
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("load", onLoad);
      window.removeEventListener("sb:intro-done", onIntroDone);
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    lockScroll(true);

    const dialog = menuRef.current;
    const background = Array.from(
      document.querySelectorAll<HTMLElement>(
        "#main, footer, .skip-link, button[aria-label='Back to top']",
      ),
    );
    background.forEach((element) => {
      element.inert = true;
    });

    const focusableSelector =
      'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
    const getFocusable = () =>
      dialog
        ? Array.from(
            dialog.querySelectorAll<HTMLElement>(focusableSelector),
          ).filter((element) => element.getClientRects().length > 0 && !element.inert)
        : [];

    const focusTimer = window.setTimeout(
      () => firstLinkRef.current?.focus(),
      220,
    );

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key !== "Tab") return;

      const items = getFocusable();
      if (items.length === 0) {
        event.preventDefault();
        return;
      }

      const first = items[0];
      const last = items[items.length - 1];
      const focused = document.activeElement;
      const focusIsInside = dialog ? dialog.contains(focused) : false;

      if (event.shiftKey) {
        if (!focusIsInside || focused === first) {
          event.preventDefault();
          last.focus();
        }
      } else if (!focusIsInside || focused === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKeyDown);
      background.forEach((element) => {
        element.inert = false;
      });
      lockScroll(false);
    };
  }, [open]);

  // Close the mobile menu when the viewport grows to the desktop layout so
  // the scroll lock and inert background can never outlive the visible dialog.
  useEffect(() => {
    if (!open) return;

    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeAtDesktop = () => {
      if (desktop.matches) setOpen(false);
    };

    closeAtDesktop();
    desktop.addEventListener("change", closeAtDesktop);
    return () => desktop.removeEventListener("change", closeAtDesktop);
  }, [open]);

  const handleNav = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: string,
  ) => {
    event.preventDefault();
    if (open) {
      setOpen(false);
      window.setTimeout(() => {
        scrollToId(id);
        menuButtonRef.current?.focus({ preventScroll: true });
      }, 150);
    } else {
      scrollToId(id);
    }
  };

  const isActive = (id: string) => active === id;

  const listVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: reduce ? 0 : 0.055,
        delayChildren: reduce ? 0 : 0.08,
      },
    },
    exit: { opacity: 0, transition: { duration: reduce ? 0 : 0.18 } },
  };

  const itemVariants = {
    hidden: reduce ? { opacity: 1 } : { opacity: 0, y: 26 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[90] border-b transition-[background-color,border-color,backdrop-filter] duration-500 ${
          scrolled || open
            ? "border-[var(--line)] bg-[rgba(8,9,12,0.78)] backdrop-blur-xl"
            : "border-transparent bg-transparent"
        }`}
      >
        <div className="wrap flex h-[72px] items-center justify-between md:h-[84px]">
          <a
            href="#home"
            onClick={(event) => handleNav(event, "home")}
            className="group flex items-center gap-3 rounded-lg"
            aria-label="Shiva Bhandari — home"
            inert={open || undefined}
            aria-hidden={open || undefined}
          >
            <LogoMark className="h-7 w-7 transition-transform duration-500 group-hover:rotate-90" />
            <span className="font-display text-[13px] font-extrabold uppercase tracking-[0.12em] text-ink md:text-sm">
              Shiva Bhandari
            </span>
          </a>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-0.5 xl:gap-1">
              {navItems.map((item) => {
                const current = isActive(item.id);
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(event) => handleNav(event, item.id)}
                      aria-current={current ? "location" : undefined}
                      className={`relative rounded-full px-3.5 py-2 text-[13px] font-semibold transition-colors duration-300 xl:px-4 ${
                        current
                          ? "text-ink"
                          : "text-muted hover:text-ink"
                      }`}
                    >
                      {item.label}
                      {current && (
                        <motion.span
                          layoutId="nav-active"
                          className="absolute inset-x-3.5 -bottom-[3px] h-[2px] rounded-full bg-lime xl:inset-x-4"
                          transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 34,
                          }}
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <button
            ref={menuButtonRef}
            type="button"
            className="icon-btn relative z-[95] lg:hidden"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <span className="flex flex-col items-end gap-[5px]" aria-hidden="true">
                <span className="block h-[1.5px] w-5 rounded-full bg-current" />
                <span className="block h-[1.5px] w-3.5 rounded-full bg-current" />
              </span>
            )}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={menuRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            data-lenis-prevent
            className="fixed inset-0 z-[80] flex flex-col overflow-y-auto bg-[rgba(8,9,12,0.97)] px-6 pb-10 pt-[calc(var(--nav-h)+1.5rem)] backdrop-blur-2xl lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.28, ease: "easeOut" }}
          >
            <div
              aria-hidden="true"
              className="tech-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 top-24 h-72 w-72 rounded-full bg-cyan/10 blur-[100px]"
            />

            <motion.nav
              aria-label="Mobile"
              className="relative flex-1"
              variants={listVariants}
              initial="hidden"
              animate="show"
              exit="exit"
            >
              <ul className="flex flex-col">
                {navItems.map((item, index) => (
                  <motion.li key={item.id} variants={itemVariants}>
                    <a
                      ref={index === 0 ? firstLinkRef : undefined}
                      href={`#${item.id}`}
                      onClick={(event) => handleNav(event, item.id)}
                      className="group flex items-center gap-4 border-b border-[var(--line)] py-3.5 sm:py-4"
                    >
                      <span className="w-6 font-mono text-[10px] font-medium tracking-[0.16em] text-lime">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display text-[clamp(2rem,9vw,3rem)] font-extrabold uppercase leading-none tracking-[-0.04em] text-ink transition-colors duration-300 group-hover:text-lime">
                        {item.label}
                      </span>
                      <ArrowUpRight
                        className="ml-auto h-5 w-5 text-muted transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-lime"
                        aria-hidden="true"
                      />
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.nav>

            <motion.div
              className="relative mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: reduce ? 0 : 0.45, duration: 0.4 }}
            >
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-sm font-semibold text-ink underline decoration-[var(--line-strong)] underline-offset-4 transition-colors hover:text-lime"
              >
                {siteConfig.email}
              </a>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                <MapPin className="h-3.5 w-3.5 text-lime" aria-hidden="true" />
                {siteConfig.location}
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
