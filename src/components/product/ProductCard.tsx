import { Link } from "react-router-dom";

import type { Product } from "@/types/product";

/** Kartica proizvoda u Hidraulik stilu — gornji amber border, spec tabela,
 *  dužine kao tagovi, boje kao kružići, hover lift. Klik vodi na detalj. */
export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      to={`/proizvodi/${product.id}`}
      className="group flex flex-col rounded border border-t-[3px] border-border border-t-primary bg-card p-6 pb-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_30px_50px_-28px_rgba(0,0,0,0.32)] sm:p-[30px] sm:pb-7"
    >
      <div className="flex items-start justify-between gap-4">
        <h3 className="max-w-[16ch] text-fluid-h3">{product.name}</h3>
        <span className="shrink-0 whitespace-nowrap rounded-sm border border-border px-[9px] py-[5px] font-mono text-[11px] tracking-[0.04em] text-primary">
          {product.code}
        </span>
      </div>

      <p className="mt-3 text-fluid-body text-muted-foreground">
        {product.tagline}
      </p>

      <table className="mb-1.5 mt-[22px] w-full border-collapse">
        <tbody>
          {product.specs.map((s) => (
            <tr key={s.label} className="border-b border-border last:border-0">
              <td className="py-2.5 text-[14.5px] text-muted-foreground">
                {s.label}
              </td>
              <td className="py-2.5 text-right text-[14.5px] font-medium">
                {s.value}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="mt-5 flex flex-col gap-4 border-t border-border pt-5">
        <div>
          <span className="mb-2.5 block font-head text-xs font-bold uppercase tracking-[0.1em] text-muted-foreground">
            Dostupne dužine
          </span>
          <div className="flex flex-wrap gap-2">
            {product.lengths.map((l) => (
              <span
                key={l}
                className="rounded-sm border border-border bg-secondary px-[11px] py-[5px] font-mono text-xs"
              >
                {l}
              </span>
            ))}
          </div>
        </div>
        <div>
          <span className="mb-2.5 block font-head text-xs font-bold uppercase tracking-[0.1em] text-muted-foreground">
            Boje
          </span>
          <div className="flex items-center gap-2.5">
            {product.colors.map((c) => (
              <span
                key={c.name}
                className="inline-flex items-center gap-[7px] text-[13px] text-muted-foreground"
              >
                <span
                  className="h-[18px] w-[18px] rounded-full border border-line-strong shadow-[inset_0_2px_4px_rgba(0,0,0,0.12)]"
                  style={{ background: c.hex }}
                />
                {c.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}
