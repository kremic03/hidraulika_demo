import { cn } from "@/lib/utils";
import { Eyebrow } from "./Eyebrow";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
  /** Na tamnoj pozadini koristi svetlu boju naslova. */
  onDark?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
  onDark = false,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-[640px]", className)}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className={cn("mt-4 text-fluid-h2", onDark && "text-on-dark")}>
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-[18px] text-fluid-lead",
            onDark ? "text-on-dark-muted" : "text-muted-foreground"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
