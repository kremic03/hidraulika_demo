import { useEffect, useState } from "react";

/** Vraća true kada je stranica skrolovana preko zadatog praga (px). */
export function useScrolled(threshold = 24): boolean {
  const [scrolled, setScrolled] = useState(
    typeof window !== "undefined" && window.scrollY > threshold
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return scrolled;
}
