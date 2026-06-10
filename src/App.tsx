import { Routes, Route } from "react-router-dom";

import { RootLayout } from "@/components/layout/RootLayout";
import { Toaster } from "@/components/ui/sonner";
import { HomePage } from "@/pages/HomePage";
import { ProductsPage } from "@/pages/ProductsPage";
import { ProductDetailPage } from "@/pages/ProductDetailPage";
import { ApplicationsPage } from "@/pages/ApplicationsPage";
import { AboutPage } from "@/pages/AboutPage";
import { ContactPage } from "@/pages/ContactPage";
import { NotFoundPage } from "@/pages/NotFoundPage";

export default function App() {
  return (
    <>
      <Routes>
        <Route element={<RootLayout />}>
          <Route index element={<HomePage />} />
          <Route path="proizvodi" element={<ProductsPage />} />
          <Route path="proizvodi/:id" element={<ProductDetailPage />} />
          <Route path="primena" element={<ApplicationsPage />} />
          <Route path="o-nama" element={<AboutPage />} />
          <Route path="kontakt" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
      <Toaster richColors position="top-center" />
    </>
  );
}
