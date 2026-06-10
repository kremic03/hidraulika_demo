import type { Product } from "@/types/product";

export type CategoryFilter = "sve" | "prehrana" | "tehnika";

export function filterProducts(
  products: Product[],
  category: CategoryFilter
): Product[] {
  if (category === "sve") return products;
  return products.filter((p) => p.category === category);
}
