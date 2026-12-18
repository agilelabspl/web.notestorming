"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import type { SiteContent } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { asset, pageHref } from "@/lib/paths";

/** Przełącznik PL / EN. Wersji EN jeszcze nie ma: jawna informacja, nie pusty link (Dok. 4 G.01). */
function LangSwitch({ site }: { site: SiteContent }) {
  const h = site.header;
  return (
    <p className="font-display text-[1.05rem] font-bold text-brand-navy">
      <span aria-current="true">{h.langCurrent}</span>
      <span aria-hidden> / </span>
      <span title={h.langOtherNote} aria-label={`${h.langOther}: ${h.langOtherNote}`} className="cursor-help opacity-60">
        {h.langOther}
      </span>
    </p>
  );
}

export function Header({ site, lang }: { site: SiteContent; lang: Locale }) {
  const { header } = site;
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape zamyka panel, fokus wraca do przycisku menu (Dok. 4 G.01).
  useEffect(() => {
    if (!open) return;
    const button = menuButton.current;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      button?.focus();
    };
  }, [open]);

  // Aktywna sekcja także na podstronach (np. /pl/narzedzia/analiza-problemu/diagram-ishikawy/).
  const isActive = (page: string) =>
    (pathname.endsWith("/") ? pathname : `${pathname}/`).startsWith(pageHref(lang, page));

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b border-border bg-white/95 backdrop-blur transition-shadow duration-300 ${
          scrolled ? "shadow-[0_2px_12px_rgba(0,0,0,0.08)]" : ""
        }`}
      >
        <div className="container-site flex h-[76px] items-center justify-between gap-6 lg:h-[104px]">
          <Link href={pageHref(lang, "")} className="shrink-0" aria-label={site.brand}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset("/images/logo-notestorming.png")}
              alt={site.logoAlt}
              width={236}
              height={64}
              className="h-12 w-auto lg:h-16"
            />
          </Link>

          <nav aria-label="Menu główne" className="hidden items-center gap-6 lg:flex xl:gap-10">
            {header.items.map((item) => (
              <Link
                key={item.page}
                href={pageHref(lang, item.page)}
                className="nav-link"
                data-active={isActive(item.page) || undefined}
                aria-current={isActive(item.page) ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
            <LangSwitch site={site} />
          </nav>

          <button
            ref={menuButton}
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-brand-navy lg:hidden"
            onClick={() => setOpen(true)}
            aria-label={header.menuOpen}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <Menu className="h-7 w-7" />
          </button>
        </div>
      </header>

      {/* Mobile: panel z prawej. Poza <header>, bo backdrop-blur nagłówka
          ograniczałby position: fixed do jego wysokości. */}
      <div
        className={`fixed inset-0 z-50 bg-black/40 transition-opacity duration-200 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setOpen(false)}
        aria-hidden
      />
      <div className={`fixed inset-0 z-50 overflow-hidden lg:hidden ${open ? "" : "pointer-events-none"}`}>
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className={`absolute right-0 top-0 flex h-dvh w-[80%] max-w-sm flex-col bg-white shadow-2xl transition-transform duration-200 ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
          inert={!open}
        >
          <div className="flex h-[76px] items-center justify-end px-4">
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
                    className="nav-link block !py-3 text-lg"
                    data-active={isActive(item.page) || undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <LangSwitch site={site} />
            </div>
          </nav>
        </div>
      </div>
    </>
  );
}
