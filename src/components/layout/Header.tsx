import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

import { Container } from "./Container";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/button";
import { useScrolled } from "@/hooks/useScrolled";
import { cn } from "@/lib/utils";

const navItems = [
  { to: "/proizvodi", label: "Proizvodi" },
  { to: "/primena", label: "Primena" },
  { to: "/o-nama", label: "O nama" },
  { to: "/kontakt", label: "Kontakt" },
];

export const NAV_HEIGHT = 76;

export function Header() {
  const scrolled = useScrolled(24);
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav
        className={cn(
          "fixed inset-x-0 top-0 z-[100] flex h-[76px] items-center transition-[background,border-color,box-shadow] duration-300",
          scrolled
            ? "border-b border-border bg-background/[0.82] shadow-[0_6px_24px_-18px_rgba(0,0,0,0.4)] backdrop-blur-[14px] backdrop-saturate-150"
            : "border-b border-transparent bg-transparent"
        )}
      >
        <Container className="flex items-center justify-between gap-6">
          <Logo />

          <div className="hidden items-center md:flex md:gap-5 lg:gap-8">
            <ul className="flex items-center md:gap-5 lg:gap-8">
              {navItems.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    className="group flex min-h-[44px] items-center whitespace-nowrap font-head text-base font-bold uppercase tracking-[0.08em] text-foreground"
                  >
                    {({ isActive }) => (
                      <span className="relative inline-block">
                        {item.label}
                        <span
                          className={cn(
                            "absolute inset-x-0 -bottom-1 h-0.5 origin-left bg-primary transition-transform duration-300 ease-[cubic-bezier(.65,.05,.36,1)] group-hover:scale-x-100",
                            isActive ? "scale-x-100" : "scale-x-0"
                          )}
                        />
                      </span>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
            <Button asChild>
              <Link to="/kontakt">Zatražite ponudu</Link>
            </Button>
          </div>

          {/* Hamburger */}
          <button
            className="relative flex h-11 w-11 flex-col items-center justify-center gap-1.5 md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Meni"
            aria-expanded={open}
          >
            <span
              className={cn(
                "block h-0.5 w-[26px] bg-foreground transition-transform duration-300",
                open && "translate-y-2 rotate-45"
              )}
            />
            <span
              className={cn(
                "block h-0.5 w-[26px] bg-foreground transition-opacity duration-200",
                open && "opacity-0"
              )}
            />
            <span
              className={cn(
                "block h-0.5 w-[26px] bg-foreground transition-transform duration-300",
                open && "-translate-y-2 -rotate-45"
              )}
            />
          </button>
        </Container>
      </nav>

      {/* Mobilni drawer */}
      <div
        className={cn(
          "fixed inset-x-0 top-[76px] z-[99] border-b border-border bg-background px-0 pb-9 pt-6 shadow-[0_24px_40px_-28px_rgba(0,0,0,0.4)] transition-transform duration-[420ms] ease-[cubic-bezier(.65,.05,.36,1)] md:hidden",
          open ? "translate-y-0" : "-translate-y-[120%]"
        )}
      >
        <Container>
          <ul className="flex flex-col">
            {navItems.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className="block border-b border-border py-4 font-head text-[28px] font-bold uppercase tracking-[0.04em]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Button asChild className="mt-6 w-full">
            <Link to="/kontakt" onClick={() => setOpen(false)}>
              Zatražite ponudu
            </Link>
          </Button>
        </Container>
      </div>
    </>
  );
}
