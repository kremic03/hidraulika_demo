import { cn } from "@/lib/utils";

/** Barlow Condensed eyebrow labela sa amber linijom ispred teksta. */
export function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-3 font-head text-sm font-bold uppercase tracking-[0.18em] text-primary",
        className
      )}
    >
      <span className="inline-block h-0.5 w-7 bg-primary" aria-hidden="true" />
      {children}
    </span>
  );
}
