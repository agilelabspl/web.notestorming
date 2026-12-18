import Link from "next/link";
import type { SiteContent } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { asset, pageHref } from "@/lib/paths";

/** Stopka wg makiet 00–07: logo z podpisem, dwie kolumny linków, pasek prawny. */
export function Footer({ site, lang }: { site: SiteContent; lang: Locale }) {
  const f = site.footer;
  return (
    <footer className="mt-auto bg-brand-navy text-white">
      <div className="container-site grid gap-10 pb-8 pt-12 md:grid-cols-[1fr_1fr] lg:grid-cols-[1.1fr_1fr_1fr]">
        <div className="md:col-span-2 lg:col-span-1">
          <Link href={pageHref(lang, "")} className="inline-block" aria-label={site.brand}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset("/images/logo-notestorming.png")}
              alt={site.logoAlt}
              width={260}
              height={70}
              className="h-[70px] w-auto"
            />
          </Link>
          <p className="mt-6 text-[1.1rem]">{f.tagline}</p>
        </div>

        {f.columns.map((col) => (
          <nav key={col.heading} aria-label={col.heading}>
            <h2 className="footer-h">{col.heading}</h2>
            <ul className="space-y-1.5 text-[1.1rem]">
              {col.links.map((l) => (
                <li key={l.page}>
                  <Link href={pageHref(lang, l.page)} className="footer-link">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="container-site">
        <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/40 py-6 text-[0.95rem]">
          <li>{f.brand}</li>
          {f.legal.map((l) => (
            <li key={l.page} className="flex items-center gap-6">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-white" />
              <Link href={pageHref(lang, l.page)} className="footer-link">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
