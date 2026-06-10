import { Link } from "react-router-dom";

import { Container } from "./Container";

const links = [
  { to: "/proizvodi", label: "Proizvodi" },
  { to: "/primena", label: "Primena" },
  { to: "/o-nama", label: "O nama" },
  { to: "/kontakt", label: "Kontakt" },
];

export function Footer() {
  return (
    <footer className="border-t border-[oklch(0.4_0.012_60)] bg-ink-strong py-10 text-on-dark-muted sm:py-11">
      <Container className="flex flex-col items-center gap-6 text-center sm:flex-row sm:flex-wrap sm:justify-between sm:text-left">
        <Link
          to="/"
          className="inline-flex items-center font-head text-[22px] font-extrabold uppercase leading-none tracking-[0.02em] text-on-dark sm:text-[26px]"
        >
          HIDRAULI<span className="text-primary">K</span>
        </Link>

        <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1 text-fluid-sm">
          {links.map((l) => (
            <li key={l.to}>
              <Link
                to={l.to}
                className="flex min-h-[44px] items-center transition-colors hover:text-primary"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <span className="text-[13px]">
          © {new Date().getFullYear()} Hidraulik Inđija · Industrijska i
          hidraulična creva
        </span>
      </Container>
    </footer>
  );
}
