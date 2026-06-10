import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";

import { Header } from "./Header";
import { Footer } from "./Footer";

/** Skroluje na vrh pri svakoj promeni rute. */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function RootLayout() {
  const { pathname } = useLocation();
  // Landing (home) ima 100vh hero koji sam offsetuje fiksni navbar;
  // ostale stranice dobijaju gornji padding visine navbara.
  const isHome = pathname === "/";

  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <Header />
      <main className={isHome ? "flex-1" : "flex-1 pt-[76px]"}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
