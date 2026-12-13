import Link from "next/link";
import type { SiteContent } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { asset, pageHref } from "@/lib/paths";
import { Txt } from "./Txt";

export function Footer({ site, lang }: { site: SiteContent; lang: Locale }) {
  const f = site.footer;
  return (
    <footer className="mt-auto bg-brand-navy text-white">
      <div className="container-site pt-14">
        {/* Wariant liniowy logo (na ciemne tło) nie istnieje jeszcze w plikach:
            do tego czasu kolorowe logo na białej karteczce. */}
        <Link
          href={pageHref(lang, "")}
          className="inline-block rounded-md bg-white p-3 shadow-note"
          aria-label={site.brand}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset("/images/logo-notestorming.png")} alt={site.logoAlt} width={174} height={48} className="h-12 w-auto" />
        </Link>
      </div>
      <div className="container-site grid gap-10 pb-14 pt-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <h2 className="footer-h">{f.navHeading}</h2>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-[15px]">
            {f.nav.map((l) => (
              <li key={l.page || "home"}>
                <Link href={pageHref(lang, l.page)} className="footer-link">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="footer-h">{f.contactHeading}</h2>
          <ul className="space-y-2 text-[15px]">
            {f.contact.map((c) => (
              <li key={c}>
                <Txt>{c}</Txt>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="footer-h">{f.socialHeading}</h2>
          <ul className="space-y-2 text-[15px]">
            {f.social.map((s) => (
              <li key={s.label}>
                {s.href ? (
                  <a href={s.href} className="footer-link" target="_blank" rel="noopener noreferrer">
                    {s.label}
                  </a>
                ) : (
                  <span>
                    {s.label} <Txt>[adres: UZUPEŁNIJ]</Txt>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="footer-h">{f.newsletterHeading}</h2>
          <p className="text-[15px] text-white/85">{f.newsletterText}</p>
          <Link href={`${pageHref(lang, "")}#newsletter`} className="btn btn-primary mt-4">
            {f.newsletterLink}
          </Link>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="container-site flex flex-col gap-2 py-6 text-sm text-white/75 md:flex-row md:items-center md:justify-between">
          <p>
            {f.copyright} ·{" "}
            <Link href={pageHref(lang, f.privacy.page)} className="footer-link">
              {f.privacy.label}
            </Link>
          </p>
          <p>
            <Txt>{f.trademark}</Txt>
          </p>
        </div>
      </div>
    </footer>
  );
}
