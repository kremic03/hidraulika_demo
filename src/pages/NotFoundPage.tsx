import { Link } from "react-router-dom";

import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/button";

export function NotFoundPage() {
  return (
    <Container className="section-y text-center">
      <p className="text-[clamp(3.5rem,2.5rem+5vw,5rem)] font-bold leading-none text-primary">
        404
      </p>
      <h1 className="mt-4 text-fluid-h2">Stranica nije pronađena</h1>
      <p className="mt-3 text-fluid-lead text-muted-foreground">
        Stranica koju tražite ne postoji ili je premeštena.
      </p>
      <Button asChild className="mt-6 w-full sm:w-auto">
        <Link to="/">Nazad na početnu</Link>
      </Button>
    </Container>
  );
}
