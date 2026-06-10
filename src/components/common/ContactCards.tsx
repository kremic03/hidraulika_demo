import { MapPin, Phone, Mail } from "lucide-react";

import { Reveal } from "./Reveal";
import company from "@/data/company.json";

const cards = [
  {
    icon: MapPin,
    label: "Adresa",
    main: company.adresa,
    sub: company.grad,
    href: undefined as string | undefined,
  },
  {
    icon: Phone,
    label: "Telefon",
    main: company.telefon,
    sub: `Viber i WhatsApp · ${company.viberWhatsapp}`,
    href: `tel:${company.telefon.replace(/\s+/g, "")}`,
  },
  {
    icon: Mail,
    label: "Email",
    main: company.email,
    sub: company.radnoVreme,
    href: `mailto:${company.email}`,
  },
];

export function ContactCards() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((c, i) => (
        <Reveal
          key={c.label}
          delay={i * 80}
          className="rounded border border-border bg-card p-7 transition-all duration-200 hover:-translate-y-[5px] hover:shadow-[0_24px_44px_-30px_rgba(0,0,0,0.3)] sm:p-[30px]"
        >
          <div className="mb-5 grid h-[52px] w-[52px] place-items-center rounded border border-border bg-secondary text-primary">
            <c.icon className="h-6 w-6" />
          </div>
          <div className="font-head text-[13px] font-bold uppercase tracking-[0.1em] text-muted-foreground">
            {c.label}
          </div>
          {c.href ? (
            <a
              href={c.href}
              className="mt-2 flex min-h-[44px] items-center text-fluid-lead font-medium break-words transition-colors hover:text-primary"
            >
              {c.main}
            </a>
          ) : (
            <div className="mt-2 flex min-h-[44px] items-center text-fluid-lead font-medium">
              {c.main}
            </div>
          )}
          <div className="mt-1 text-fluid-sm text-muted-foreground">
            {c.sub}
          </div>
        </Reveal>
      ))}
    </div>
  );
}
