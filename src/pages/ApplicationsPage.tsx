import { Link } from "react-router-dom";

import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ApplicationColumns } from "@/components/common/ApplicationColumns";

export function ApplicationsPage() {
  return (
    <section className="section-y">
      <Container>
        <SectionHeading
          eyebrow="Oblasti primene"
          title="Gde se naša creva koriste"
          description="Od prehrane i pitke vode do aspiracije, dimovoda i hidraulike — biramo i izrađujemo crevo prema mediju i nameni."
          className="mb-10 sm:mb-14"
        />
        <ApplicationColumns />

        <p className="mt-12 text-fluid-body text-muted-foreground">
          Niste sigurni koje crevo vam treba?{" "}
          <Link to="/kontakt" className="font-medium text-primary">
            Pošaljite nam upit
          </Link>{" "}
          i pomoći ćemo vam u izboru.
        </p>
      </Container>
    </section>
  );
}
