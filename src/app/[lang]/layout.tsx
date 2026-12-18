import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Caveat, Montserrat, Nunito } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { RevealObserver } from "@/components/RevealObserver";
import { getSite } from "@/lib/content";
import { hasLocale, indexable, locales } from "@/lib/i18n";
import "../globals.css";

// Fonty z makiet 00–07: Montserrat (nagłówki), Nunito (tekst).
// Docelowo Avenir Black/Book po dostarczeniu licencji (Dok. 4).
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin", "latin-ext"],
  weight: ["600", "700", "800"],
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "600", "700"],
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
      className={`${montserrat.variable} ${nunito.variable} ${caveat.variable} antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col">
        {/* Animacje pojawiania się tylko z JS: bez JS treść jest widoczna od razu. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-white focus:p-3">
          Przejdź do treści
        </a>
        <Header site={site} lang={lang} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer site={site} lang={lang} />
        <RevealObserver />
      </body>
    </html>
  );
}
