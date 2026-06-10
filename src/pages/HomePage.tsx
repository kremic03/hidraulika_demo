import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import { Container } from "@/components/layout/Container";
import { Hero } from "@/components/common/Hero";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Eyebrow } from "@/components/common/Eyebrow";
import { Reveal } from "@/components/common/Reveal";
import { ApplicationColumns } from "@/components/common/ApplicationColumns";
import { AboutStats } from "@/components/common/AboutStats";
import { ContactCards } from "@/components/common/ContactCards";
import { ProductCard } from "@/components/product/ProductCard";
import { Button } from "@/components/ui/button";
import { useFeaturedProducts } from "@/hooks/useProducts";
import company from "@/data/company.json";

export function HomePage() {
  const featured = useFeaturedProducts();

  return (
    <>
      <Hero />

      {/* PROIZVODI */}
      <section id="proizvodi" className="section-y">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Asortiman"
              title="Creva za svaku namenu"
              description="Industrijska i hidraulična creva, aspiracija i ventilacija, dimovodi, prehrana i voda — izrada po Vašem zahtevu, i dužina i priključaka."
              className="mb-10 sm:mb-14"
            />
          </Reveal>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7">
            {featured.map((p, i) => (
              <Reveal key={p.id} delay={i * 80}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
          <div className="mt-10">
            <Button asChild variant="outline" className="w-full sm:w-auto">
              <Link to="/proizvodi">
                Svi proizvodi <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </Container>
      </section>

      {/* PRIMENA */}
      <section
        id="primena"
        className="section-y border-y border-border bg-surface"
      >
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Oblasti primene"
              title="Gde se naša creva koriste"
              description="Od prehrane i pitke vode do aspiracije, dimovoda i hidraulike — biramo i izrađujemo crevo prema mediju i nameni."
              className="mb-10 sm:mb-14"
            />
          </Reveal>
          <ApplicationColumns />
        </Container>
      </section>

      {/* O NAMA */}
      <section id="onama" className="section-y bg-ink-strong">
        <Container>
          <div className="grid items-center gap-10 md:grid-cols-[1fr_0.85fr] md:gap-16">
            <Reveal>
              <Eyebrow>O nama</Eyebrow>
              <h2 className="mt-4 text-fluid-h2 text-on-dark">
                Iskustvo koje stoji iza svakog metra
              </h2>
              <p className="mt-5 max-w-[48ch] text-fluid-lead text-on-dark-muted">
                {company.oNama}
              </p>
              <p className="mt-5 max-w-[48ch] text-fluid-lead text-on-dark-muted">
                Izrada po Vašem zahtevu — i dužina i priključaka. Priključni
                elementi standardnih ili specijalnih potreba: čelik, inox, mesing.
                Vršimo i servis hidrauličnih creva.
              </p>
            </Reveal>
            <Reveal>
              <AboutStats />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* KONTAKT */}
      <section id="kontakt" className="section-y">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Kontakt"
              title="Zatražite ponudu"
              description="Javite nam medij, dimenzije i potrebne dužine — izrađujemo crevo po meri, i dužinu i priključke. Dostupni smo i na Viber i WhatsApp."
              className="mb-10 sm:mb-14"
            />
          </Reveal>
          <ContactCards />
          <div className="mt-10">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <Link to="/kontakt">
                Pošaljite upit <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
