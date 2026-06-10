# Hidraulik — Demo sajt

Demo prezentacioni sajt za prodaju i servis PVC hidrauličnih creva.
Čisto frontend rešenje (bez backenda), podaci su statički u `src/data`.

Vizuelni identitet je portovan iz Claude Design handoff bundle-a (**Hidraulik
Landing**): industrijska amber akcent boja (oklch), topli off-white/grafit
neutralci, **Barlow Condensed** za naslove i **Inter** za body. Akcent boja se
menja preko jedne CSS varijable `--primary` u [src/index.css](src/index.css).

## Stack

- **React 19 + TypeScript + Vite** — brz dev/build, tipovana sigurnost
- **Tailwind CSS v4** (`@tailwindcss/vite`) — stilizovanje
- **shadcn/ui** (new-york) — UI komponente u `src/components/ui`
- **React Router v7** — rutiranje
- **react-hook-form + zod** — kontakt forma i validacija
- **sonner** — toast notifikacije
- **lucide-react** — ikone

## Pokretanje

```bash
npm install
npm run dev      # development server
npm run build    # produkcijski build
npm run preview  # pregled build-a
```

## Struktura

```
src/
├── components/
│   ├── ui/        # shadcn primitive (Button, Card, Select...)
│   ├── layout/    # Header, Footer, Container, RootLayout
│   ├── common/    # Hero, SectionHeading, CTASection
│   └── product/   # ProductCard, ProductFilters, ProductSpecsTable
├── pages/         # po jedna komponenta za svaku rutu
├── data/          # STATIČKI podaci (products, applications, company)
├── hooks/         # useProducts
├── lib/           # cn(), formatiranje i filtriranje proizvoda
└── types/         # TypeScript modeli
```

## Stranice

| Ruta             | Stranica                                                   |
| ---------------- | ---------------------------------------------------------- |
| `/`              | Hidraulik landing (hero, proizvodi, primena, o nama, kontakt) |
| `/proizvodi`     | Katalog + filter po kategoriji                             |
| `/proizvodi/:id` | Detalj proizvoda                                           |
| `/primena`       | Oblasti primene                                            |
| `/o-nama`        | O kompaniji (animirani statistički brojači)                |
| `/kontakt`       | Kontakt kartice + forma (demo)                             |

Početna je verni jednostranični landing iz dizajna; navbar vodi na zasebne,
detaljnije stranice (iste sekcije reuse-uju komponente iz `components/common`).

## Ključne komponente (iz dizajna)

- `Hero` + `HoseCrossSection` — 100vh hero sa presekom creva izvedenim čistim CSS-om
- `Header` — navbar transparentan na vrhu → beli blur + border pri scrollu, hamburger→X drawer
- `ProductCard` — kartica sa gornjim amber borderom, spec tabelom, dužinama i color swatch-evima
- `AboutStats` / `AnimatedCounter` — statistika sa brojačima na scroll
- `Reveal` — fade-in + slide-up na ulazak u viewport (IntersectionObserver)

## Napomene

- Kontakt forma je **demo** — ne šalje podatke na server, već prikazuje toast.
  Landing sekcija „Kontakt" prati dizajn (tri info kartice, bez forme); puna forma
  je na `/kontakt` stranici. Za pravo slanje priključite EmailJS/Formspree ili `mailto:`.
- Filter kataloga živi u URL-u (`?kategorija=prehrana|tehnika`), pa su linkovi deljivi.
- Presek creva i kartice su čist CSS/SVG — bez slika; podaci proizvoda su u
  `src/data/products.json` (schema: `code`, `tagline`, `specs`, `lengths`, `colors`).
