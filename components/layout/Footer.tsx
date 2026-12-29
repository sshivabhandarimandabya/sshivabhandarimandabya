"use client";

import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import { navItems, siteConfig } from "@/data/portfolio";
import { scrollToId } from "@/lib/scroll";
import LogoMark from "@/components/ui/LogoMark";
import { LinkedInIcon } from "@/components/ui/SocialIcons";

export default function Footer() {
  const year = new Date().getFullYear();

  const handleAnchor = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: string,
  ) => {
    event.preventDefault();
    scrollToId(id);
  };

  return (
    <footer className="relative overflow-hidden border-t border-[var(--line)] bg-[#0b0d12]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[70%] -translate-x-1/2 rounded-full bg-lime/[0.045] blur-[110px]"
      />
      <div className="wrap relative pt-16 md:pt-24">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_0.7fr_0.9fr] lg:gap-16">
          <div>
            <button
              type="button"
              onClick={() => scrollToId("home")}
              className="flex items-center gap-3 text-left"
              aria-label="Back to top"
            >
              <LogoMark className="h-8 w-8" />
              <span className="font-display text-xl font-extrabold uppercase tracking-[0.06em] text-ink md:text-2xl">
                Shiva Bhandari
              </span>
            </button>
            <p className="mt-6 max-w-md font-display text-2xl font-semibold leading-tight tracking-[-0.02em] text-ink/90 md:text-[1.75rem]">
              {siteConfig.tagline}
            </p>
            <p className="mt-5 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
              <MapPin className="h-3.5 w-3.5 text-lime" aria-hidden="true" />
              {siteConfig.location}
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-muted">
              Navigate
            </p>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2.5 lg:grid-cols-1">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(event) => handleAnchor(event, item.id)}
                    className="text-sm text-muted transition-colors duration-300 hover:text-lime"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-muted">
              Connect
            </p>
            <ul className="mt-5 space-y-3.5">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="group inline-flex items-start gap-3 text-sm text-muted transition-colors hover:text-ink"
                >
                  <Mail
                    className="mt-0.5 h-4 w-4 flex-none text-cyan transition-colors group-hover:text-lime"
                    aria-hidden="true"
                  />
                  <span className="break-all">{siteConfig.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.phoneHref}
                  className="group inline-flex items-center gap-3 text-sm text-muted transition-colors hover:text-ink"
                >
                  <Phone
                    className="h-4 w-4 flex-none text-cyan transition-colors group-hover:text-lime"
                    aria-hidden="true"
                  />
                  <span>{siteConfig.phone}</span>
                </a>
              </li>
              <li>
                {siteConfig.linkedinUrl ? (
                  <a
                    href={siteConfig.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-3 text-sm text-muted transition-colors hover:text-ink"
                  >
                    <LinkedInIcon className="h-4 w-4 flex-none text-cyan transition-colors group-hover:text-lime" />
                    <span>LinkedIn</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-3 text-sm text-muted">
                    <LinkedInIcon className="h-4 w-4 flex-none text-muted" />
                    <span>LinkedIn — profile link coming soon</span>
                  </span>
                )}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-[var(--line)] py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Shiva Bhandari. All rights reserved.</p>
          <button
            type="button"
            onClick={() => scrollToId("home")}
            className="group inline-flex w-fit items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted transition-colors hover:text-lime"
          >
            Back to top
            <ArrowUp
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      <div className="relative mt-2 flex justify-center overflow-hidden" aria-hidden="true">
        <span className="footer-watermark translate-y-[18%]">SHIVA</span>
      </div>
    </footer>
  );
}
