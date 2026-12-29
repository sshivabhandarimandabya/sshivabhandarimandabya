"use client";

import { RotateCcw } from "lucide-react";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="relative grid min-h-[100svh] place-items-center overflow-hidden px-5 py-24">
      <div
        aria-hidden="true"
        className="tech-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-80 w-80 -translate-x-1/2 rounded-full bg-cyan/10 blur-[110px]"
      />
      <div className="panel relative w-full max-w-xl p-8 text-center sm:p-12">
        <p className="eyebrow justify-center">
          <span className="text-lime">System notice</span>
        </p>
        <h1 className="mt-5 font-display text-4xl font-extrabold uppercase leading-[0.92] tracking-[-0.04em] text-ink sm:text-5xl">
          A connection
          <br />
          dropped<span className="text-lime">.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-muted sm:text-base">
          Something interrupted this page. Try loading it again. If the problem
          continues, email Shiva directly at{" "}
          <a
            href="mailto:tn.sshivabhandari@gmail.com"
            className="text-ink underline decoration-[var(--line-strong)] underline-offset-4 hover:text-lime"
          >
            tn.sshivabhandari@gmail.com
          </a>
          .
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button type="button" onClick={reset} className="btn btn-primary">
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Try again
          </button>
          <a href="/" className="btn btn-ghost">
            Back to home
          </a>
        </div>
      </div>
    </section>
  );
}
