"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import type { SiteContent } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { asset, pageHref } from "@/lib/paths";

export function Header({ site, lang }: { site: SiteContent; lang: Locale }) {
  const { header } = site;
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Zamknij panel klawiszem Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  // Aktywna sekcja także na podstronach (np. /pl/narzedzia/kategoria-1/narzedzie-1/).
  const isActive = (page: string) => (pathname.endsWith("/") ? pathname : `${pathname}/`).startsWith(pageHref(lang, page));

  return (
    <>
    <header
      className={`sticky top-0 z-50 bg-white/95 backdrop-blur transition-shadow duration-300 ${
        scrolled ? "shadow-[0_2px_12px_rgba(0,0,0,0.08)]" : ""
      }`}
    >
      <div className="container-site flex h-[72px] items-center justify-between gap-6">
        <Link href={pageHref(lang, "")} className="shrink-0" aria-label={site.brand}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset("/images/logo-notestorming.png")}
            alt={site.logoAlt}
            width={174}
            height={48}
            className="h-12 w-auto"
          />
        </Link>

        {/* Desktop */}
        <nav aria-label="Menu główne" className="hidden lg:flex items-center gap-5">
          {header.groups.map((g) => (
            <div key={g.label} className="group relative">
              <button
                type="button"
                className="nav-link inline-flex items-center gap-1"
                aria-haspopup="true"
              >
                {g.label}
                <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />
              </button>
              <div className="invisible absolute left-0 top-full pt-3 opacity-0 transition-opacity duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                <ul className="min-w-52 rounded-lg border border-border bg-white p-2 shadow-card">
                  {g.children.map((c) => (
                    <li key={c.page}>
                      <Link
                        href={pageHref(lang, c.page)}
                        className="block rounded-md px-3 py-2 text-[15px] hover:bg-bg-yellow-soft"
                      >
                        {c.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
          {header.items.map((item) => (
            <Link
              key={item.page}
              href={pageHref(lang, item.page)}
              className="nav-link"
              data-active={isActive(item.page) || undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href={pageHref(lang, header.cta.page)}
            className="btn btn-primary hidden min-[1200px]:inline-flex !px-5 !text-[15px]"
          >
            {header.cta.label}
          </Link>
          <button
            type="button"
            className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-md text-brand-navy"
            onClick={() => setOpen(true)}
            aria-label={header.menuOpen}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <Menu className="h-7 w-7" />
          </button>
        </div>
      </div>

    </header>

      {/* Mobile: panel wysuwany z prawej, 80% szerokości. Poza <header>, bo
          backdrop-blur nagłówka ograniczałby position: fixed do jego wysokości. */}
      <div
        className={`lg:hidden fixed inset-0 z-50 bg-black/40 transition-opacity duration-300 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setOpen(false)}
        aria-hidden
      />
      <div
        className={`lg:hidden fixed inset-0 z-50 overflow-hidden ${open ? "" : "pointer-events-none"}`}
      >
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={`absolute right-0 top-0 flex h-dvh w-[80%] max-w-sm flex-col bg-white shadow-2xl transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
        inert={!open}
      >
        <div className="flex h-[72px] items-center justify-end px-4">
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-brand-navy"
            onClick={() => setOpen(false)}
            aria-label={header.menuClose}
          >
            <X className="h-7 w-7" />
          </button>
        </div>
        <nav
          aria-label="Menu mobilne"
          className="flex-1 overflow-y-auto px-6 pb-8"
          onClick={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)}
        >
          <ul className="space-y-1">
            {header.items.map((item) => (
              <li key={item.page}>
                <Link
                  href={pageHref(lang, item.page)}
                  className="block py-3 text-lg font-bold text-brand-navy"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            {header.groups.map((g) => (
              <li key={g.label} className="pt-4">
                <p className="pb-1 text-sm uppercase tracking-wide text-neutral-500">{g.label}</p>
                <ul>
                  {g.children.map((c) => (
                    <li key={c.page}>
                      <Link href={pageHref(lang, c.page)} className="block py-2.5 text-lg">
                        {c.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <Link href={pageHref(lang, header.cta.page)} className="btn btn-primary mt-8 w-full">
            {header.cta.label}
          </Link>
        </nav>
      </div>
      </div>
    </>
  );
}
