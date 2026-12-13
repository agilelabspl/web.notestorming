import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Caveat, Nunito_Sans } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { getSite } from "@/lib/content";
import { hasLocale, indexable, locales } from "@/lib/i18n";
import "../globals.css";

// Zamiennik Avenir (Dok. 1, rozdz. 3). Avenir/Avenir Next zostają w stosie
// jako font systemowy Apple, bez osadzania.
const nunitoSans = Nunito_Sans({
  variable: "--font-nunito-sans",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "700", "900"],
});

// Licencjonowany font odręczny na karteczki zamiast Segoe Print (Dok. 1, rozdz. 3).
const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "700"],
});

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const metadata: Metadata = {
  title: "Notestorming®",
  robots: indexable ? undefined : { index: false, follow: false },
};

export default async function LangLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const site = getSite(lang);

  return (
    <html
      lang={lang}
      className={`${nunitoSans.variable} ${caveat.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-white focus:p-3">
          Przejdź do treści
        </a>
        <Header site={site} lang={lang} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer site={site} lang={lang} />
      </body>
    </html>
  );
}
