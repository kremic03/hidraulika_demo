export type ProductCategory = "prehrana" | "tehnika";

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  /** URL-friendly identifikator, koristi se u ruti /proizvodi/:id */
  id: string;
  name: string;
  /** Kod proizvoda, npr. "FOOD-LINE 40" */
  code: string;
  tagline: string;
  /** Duži opis za detaljnu stranicu */
  description: string;
  category: ProductCategory;
  specs: ProductSpec[];
  /** Dostupne dužine kao tagovi, npr. ["10 m", "25 m"] */
  lengths: string[];
  colors: ProductColor[];
  /** Konkretne oblasti primene za detaljnu stranicu */
  applications: string[];
  featured: boolean;
}

export interface ApplicationArea {
  id: string;
  naziv: string;
  ikona: string;
  opis: string;
  primeri: string[];
}

export interface CompanyInfo {
  naziv: string;
  slogan: string;
  oNama: string;
  godinaOsnivanja: number;
  telefon: string;
  viberWhatsapp: string;
  email: string;
  adresa: string;
  grad: string;
  radnoVreme: string;
}
