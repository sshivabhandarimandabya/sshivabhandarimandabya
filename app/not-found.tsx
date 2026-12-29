import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative grid min-h-[100svh] place-items-center overflow-hidden px-5 py-24">
      <div
        aria-hidden="true"
        className="tech-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-80 w-80 -translate-x-1/2 rounded-full bg-lime/10 blur-[110px]"
      />
      <div className="relative text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-lime">
          Error 404 / Route not found
        </p>
        <p
          className="mt-4 font-display text-[clamp(6rem,24vw,14rem)] font-extrabold leading-[0.8] tracking-[-0.06em] text-ink"
          aria-hidden="true"
        >
          4<span className="text-lime">0</span>4
        </p>
        <h1 className="mt-6 font-display text-3xl font-extrabold uppercase leading-none tracking-[-0.035em] text-ink sm:text-4xl">
          This path does not exist.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted sm:text-base">
          The page may have moved, or the address may be mistyped. Return to the
          portfolio home page to continue.
        </p>
        <a href="/" className="btn btn-primary mt-8">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to portfolio
        </a>
      </div>
    </section>
  );
}
