import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

/** Logo "HIDRAULIK" sa K kao amber akcentom. */
export function Logo({ className }: { className?: string }) {
  return (
    <Link
      to="/"
      className={cn(
        "inline-flex items-center font-head text-[22px] font-extrabold uppercase leading-none tracking-[0.02em] sm:text-[26px]",
        className
      )}
    >
      HIDRAULI<span className="text-primary">K</span>
    </Link>
  );
}
