import productsData from "@/data/products.json";
import type { Product } from "@/types/product";

const products = productsData as Product[];

/** Vraća sve proizvode (statički, iz JSON-a). */
export function useProducts(): Product[] {
  return products;
}

/** Vraća jedan proizvod po id-u ili undefined. */
export function useProduct(id: string | undefined): Product | undefined {
  return products.find((p) => p.id === id);
}

/** Vraća istaknute proizvode za početnu stranicu. */
export function useFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}
