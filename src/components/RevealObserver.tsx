"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Jednorazowe pojawienie elementów z atrybutem data-reveal przy wejściu
 * w pole widzenia (Dok. 4: opacity + translateY, 300–450 ms).
 * Opóźnienie kaskady ustawia zmienna CSS --i na elemencie.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
