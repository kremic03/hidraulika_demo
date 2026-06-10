import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";

import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";
import { ProductCard } from "@/components/product/ProductCard";
import { ProductFilters } from "@/components/product/ProductFilters";
import { useProducts } from "@/hooks/useProducts";
import { filterProducts, type CategoryFilter } from "@/lib/product-filter";

const validCategories: CategoryFilter[] = ["sve", "prehrana", "tehnika"];

export function ProductsPage() {
  const products = useProducts();
  const [searchParams, setSearchParams] = useSearchParams();

  const raw = searchParams.get("kategorija") as CategoryFilter | null;
  const category: CategoryFilter =
    raw && validCategories.includes(raw) ? raw : "sve";

  const handleChange = (next: CategoryFilter) => {
    const params = new URLSearchParams();
    if (next !== "sve") params.set("kategorija", next);
    setSearchParams(params, { replace: true });
  };

  const filtered = useMemo(
    () => filterProducts(products, category),
    [products, category]
  );

  return (
    <section className="section-y">
      <Container>
        <SectionHeading
          eyebrow="Asortiman"
          title="Naši proizvodi"
          description="Industrijska i hidraulična creva, aspiracija i ventilacija, dimovodi, prehrana i voda. Izrada po Vašem zahtevu — i dužina i priključaka."
          className="mb-10"
        />

        <ProductFilters value={category} onChange={handleChange} />

        {filtered.length > 0 ? (
          <div className="auto-grid mt-8">
            {filtered.map((p, i) => (
              <Reveal key={p.id} delay={i * 60}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="mt-12 rounded border border-dashed border-border py-16 text-center text-muted-foreground">
            Nema proizvoda u ovoj kategoriji.
          </div>
        )}
      </Container>
    </section>
  );
}
