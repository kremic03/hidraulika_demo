import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/common/Eyebrow";
import { AboutStats } from "@/components/common/AboutStats";
import company from "@/data/company.json";

export function AboutPage() {
  return (
    <section className="section-y bg-ink-strong">
      <Container>
        <div className="grid items-center gap-10 md:grid-cols-[1fr_0.85fr] md:gap-16">
          <div>
            <Eyebrow>O nama</Eyebrow>
            <h2 className="mt-4 text-fluid-h2 text-on-dark">
              Iskustvo koje stoji iza svakog metra
            </h2>
            <p className="mt-5 max-w-[48ch] text-fluid-lead text-on-dark-muted">
              {company.oNama}
            </p>
            <p className="mt-5 max-w-[48ch] text-fluid-lead text-on-dark-muted">
              Izrada po Vašem zahtevu — i dužina i priključaka. Priključni elementi
              standardnih ili specijalnih potreba: čelik, inox, mesing. Vršimo i
              servis hidrauličnih creva.
            </p>
          </div>
          <AboutStats />
        </div>
      </Container>
    </section>
  );
}
