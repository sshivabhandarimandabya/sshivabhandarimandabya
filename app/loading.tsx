import LogoMark from "@/components/ui/LogoMark";

export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Loading page"
      className="grid min-h-[100svh] place-items-center bg-[#08090C]"
    >
      <div className="flex flex-col items-center gap-5">
        <LogoMark className="h-11 w-11 animate-pulse" />
        <div className="h-[2px] w-48 overflow-hidden bg-white/10">
          <div className="h-full w-1/2 animate-pulse bg-lime" />
        </div>
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
          Loading portfolio
        </p>
      </div>
    </div>
  );
}
