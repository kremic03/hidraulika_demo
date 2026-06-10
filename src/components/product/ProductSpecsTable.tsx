import type { Product } from "@/types/product";

/** Tabela tehničkih specifikacija proizvoda. */
export function ProductSpecsTable({ product }: { product: Product }) {
  return (
    <table className="w-full border-collapse">
      <tbody>
        {product.specs.map((s) => (
          <tr key={s.label} className="border-b border-border last:border-0">
            <td className="py-3 text-[15px] text-muted-foreground">
              {s.label}
            </td>
            <td className="py-3 text-right text-[15px] font-medium">
              {s.value}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
