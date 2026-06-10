import { Link } from "react-router-dom";

import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "./Eyebrow";
import { HoseCrossSection } from "./HoseCrossSection";

export function Hero() {
  return (
    <header className="relative flex min-h-[100svh] items-center overflow-hidden pt-[76px]">
      {/* Pozadinska mreža sa radijalnom maskom */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-50"
        style={{
          backgroundImage:
            "linear-gradient(var(--line, oklch(0.885 0.008 75)) 1px, transparent 1px), linear-gradient(90deg, var(--line, oklch(0.885 0.008 75)) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          WebkitMaskImage:
            "radial-gradient(120% 90% at 80% 50%, #000 0%, transparent 70%)",
          maskImage:
            "radial-gradient(120% 90% at 80% 50%, #000 0%, transparent 70%)",
        }}
      />

      <Container className="grid w-full items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Sadržaj levo */}
        <div className="relative z-[2] py-10 sm:py-12">
          <Eyebrow>Prodaja · Servis · Izrada po meri</Eyebrow>
          <h1 className="mt-[22px] max-w-[14ch] text-fluid-h1">
            Industrijska i hidraulična creva{" "}
            <span className="text-primary">po posebnoj nameni</span>
          </h1>
          <p className="mt-6 max-w-[48ch] text-fluid-lead text-muted-foreground">
            Izrada po Vašem zahtevu — i dužina i priključaka. Priključni elementi
            standardnih ili specijalnih potreba: čelik, inox, mesing. Vršimo i
            servis hidrauličnih creva.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <Link to="/kontakt">Zatražite ponudu</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
              <Link to="/proizvodi">Pogledajte proizvode</Link>
            </Button>
          </div>
        </div>

        {/* Vizual desno — CSS presek creva */}
        <div className="relative z-[1] hidden h-full min-h-[60vh] lg:block">
          <HoseCrossSection />
        </div>
      </Container>

      {/* Scroll indikator */}
      <div className="absolute bottom-7 left-8 z-[3] flex items-center gap-3 font-head text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground max-sm:left-[22px]">
        <span className="relative h-[34px] w-[22px] rounded-[12px] border-2 border-line-strong">
          <span
            className="absolute left-1/2 top-[7px] h-[7px] w-[3px] -translate-x-1/2 rounded-sm bg-primary"
            style={{ animation: "scrolldot 1.6s infinite" }}
          />
        </span>
        Skrolujte
      </div>
    </header>
  );
}
