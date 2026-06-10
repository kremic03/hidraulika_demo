import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";

import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/common/Eyebrow";
import { ProductSpecsTable } from "@/components/product/ProductSpecsTable";
import { useProduct } from "@/hooks/useProducts";
import { categoryLabels } from "@/lib/product-format";

export function ProductDetailPage() {
  const { id } = useParams();
  const product = useProduct(id);

  if (!product) {
    return (
      <Container className="py-24 text-center">
        <h1 className="text-3xl">Proizvod nije pronađen</h1>
        <p className="mt-3 text-muted-foreground">
          Traženi proizvod ne postoji ili je uklonjen.
        </p>
        <Button asChild className="mt-6">
          <Link to="/proizvodi">Nazad na proizvode</Link>
        </Button>
      </Container>
    );
  }

  return (
    <section className="section-y">
      <Container>
        <Link
          to="/proizvodi"
          className="inline-flex min-h-[44px] items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" /> Svi proizvodi
        </Link>

        <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Vizual — presek u stilu landinga, sažet */}
          <div className="flex items-center justify-center rounded border border-t-[3px] border-border border-t-primary bg-card p-6 sm:p-10">
            <div className="relative aspect-square w-full max-w-[360px]">
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle at 38% 32%, oklch(0.42 0.012 60), oklch(0.27 0.012 60))",
                  boxShadow:
                    "0 40px 80px -30px rgba(0,0,0,0.5), inset 0 4px 14px rgba(255,255,255,0.06)",
                }}
              />
              <div
                className="absolute rounded-full"
                style={{
                  inset: "11%",
                  background:
                    "repeating-conic-gradient(oklch(0.66 0.17 48) 0deg 6deg, oklch(0.58 0.16 45) 6deg 12deg)",
                }}
              />
              <div
                className="absolute rounded-full"
                style={{ inset: "17%", background: "oklch(0.30 0.012 60)" }}
              />
              <div
                className="absolute rounded-full"
                style={{
                  inset: "24%",
                  background:
                    "radial-gradient(circle at 42% 38%, oklch(0.93 0.006 75), oklch(0.80 0.01 75))",
                  boxShadow: "inset 0 8px 28px rgba(0,0,0,0.22)",
                }}
              />
            </div>
          </div>

          <div>
            <div className="flex items-center gap-3">
              <Eyebrow>{categoryLabels[product.category]}</Eyebrow>
              <span className="rounded-sm border border-border px-[9px] py-[5px] font-mono text-[11px] tracking-[0.04em] text-primary">
                {product.code}
              </span>
            </div>
            <h1 className="mt-4 text-fluid-h2">{product.name}</h1>
            <p className="mt-4 text-fluid-lead text-muted-foreground">
              {product.description}
            </p>

            <div className="mt-7">
              <h2 className="mb-3 font-head text-xs font-bold uppercase tracking-[0.1em] text-muted-foreground">
                Oblasti primene
              </h2>
              <ul className="grid gap-2 sm:grid-cols-2">
                {product.applications.map((a) => (
                  <li
                    key={a}
                    className="flex items-center gap-2 text-fluid-body"
                  >
                    <Check className="h-4 w-4 shrink-0 text-primary" /> {a}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <span className="font-head text-xs font-bold uppercase tracking-[0.1em] text-muted-foreground">
                Dužine:
              </span>
              {product.lengths.map((l) => (
                <span
                  key={l}
                  className="rounded-sm border border-border bg-secondary px-[11px] py-[5px] font-mono text-xs"
                >
                  {l}
                </span>
              ))}
            </div>

            <Button asChild size="lg" className="mt-8">
              <Link to={`/kontakt?proizvod=${product.id}`}>
                Zatražite ponudu <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="mt-12">
          <h2 className="mb-4 text-fluid-h3">Tehničke karakteristike</h2>
          <div className="max-w-2xl rounded border border-border bg-card px-6 py-2 sm:px-7">
            <ProductSpecsTable product={product} />
          </div>
        </div>
      </Container>
    </section>
  );
}
