import { cn } from "@/lib/utils";
import type { CategoryFilter } from "@/lib/product-filter";

const options: { value: CategoryFilter; label: string }[] = [
  { value: "sve", label: "Svi proizvodi" },
  { value: "prehrana", label: "Prehrambena" },
  { value: "tehnika", label: "Tehnička" },
];

interface ProductFiltersProps {
  value: CategoryFilter;
  onChange: (next: CategoryFilter) => void;
}

export function ProductFilters({ value, onChange }: ProductFiltersProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button
          key={o.value}
          onClick={() => onChange(o.value)}
          className={cn(
            "inline-flex min-h-[44px] items-center rounded-sm border-2 px-5 font-head text-[15px] font-bold uppercase tracking-wide transition-colors",
            value === o.value
              ? "border-primary bg-primary text-primary-foreground"
              : "border-line-strong bg-transparent text-foreground hover:border-foreground"
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
