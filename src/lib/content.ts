// Jedyna warstwa dostępu do treści. Komponenty nie importują JSON-ów
// bezpośrednio, więc w kroku 2 podmieniamy tylko ten plik na zapytania do CMS.
import type { Locale } from "./i18n";
import sitePl from "@/content/pl/site.json";
import homePl from "@/content/pl/home.json";
import academyPl from "@/content/pl/academy.json";
import pagesPl from "@/content/pl/pages.json";
import toolsPl from "@/content/pl/tools.json";

export type NoteColor = "yellow" | "navy" | "gray" | "black";

/** Link do podstrony: page = slug z pages.json, "" = strona główna. */
export type PageLink = { label: string; page: string };

/**
 * Przycisk: page = podstrona, href = kotwica (#...) lub adres zewnętrzny.
 * Bez page i href przycisk jest zaślepką (adres do uzupełnienia).
 */
export type Cta = { label: string; page?: string; href?: string; stubNote?: string };

/** Karteczka z ikoną (ikony: nazwy z components/icons.tsx). */
export type Note = { label: string; icon: string; color: NoteColor };

/** Zdjęcie: base = /images/nazwa (warianty -800 i -1200 .webp). */
export type Img = { src: string; alt: string };

export type SiteContent = {
  brand: string;
  logoAlt: string;
  header: {
    items: PageLink[];
    langCurrent: string;
    langOther: string;
    langOtherNote: string;
    menuOpen: string;
    menuClose: string;
  };
  footer: {
    tagline: string;
    columns: { heading: string; links: PageLink[] }[];
    brand: string;
    legal: PageLink[];
  };
  breadcrumbHome: string;
  photoCaption: string;
};

export type HomeContent = {
  meta: { title: string; description: string };
  hero: { title: string; titleNote: string; subtitle: string; image: Img; primary: PageLink; secondary: PageLink };
  about: {
    title: string;
    text: string;
    image: Img;
    notes: { label: string; icon: string; color: NoteColor }[];
    notesNote: string;
    cta: PageLink;
  };
  tools: { title: string; subtitle: string; note: string; cta: PageLink };
  audience: {
    title: string;
    subtitle: string;
    items: { title: string; text: string; icon: string; page: string }[];
    linkLabel: string;
  };
  academy: { title: string; subtitle: string; cta: PageLink };
  trainings: { title: string; empty: string; cta: PageLink };
  book: { title: string; text: string; availability: string; coverPlaceholder: string; cta: PageLink };
  trust: { title: string; counters: { value: string; label: string }[]; logosNote: string; logosCount: number };
  blog: { title: string; note: string; items: { title: string; date: string; lead: string }[]; cta: PageLink };
  newsletter: { title: string; text: string; question: PageLink };
  forms: { nameLabel: string; emailLabel: string; consent: string; submit: string; notConnected: string };
};

export type AcademyContent = {
  levels: { name: string; text: string; status: string; color: NoteColor }[];
  levelLink: string;
};

export type PageBlock =
  | { type: "text"; heading?: string; paragraphs: string[] }
  | { type: "list"; heading?: string; items: string[] }
  | { type: "cards"; heading?: string; items: { title: string; text: string }[] }
  | { type: "faq"; heading?: string; items: { q: string; a: string }[] }
  | { type: "placeholder"; heading?: string; text: string }
  | { type: "academy" };

export type PageContent = {
  slug: string;
  /** true = strona ma własny szablon (np. katalog narzędzi), nie generyczny [slug]. */
  custom?: boolean;
  title: string;
  breadcrumb?: string;
  meta: { description: string };
  lead: string;
  blocks: PageBlock[];
  related: PageLink[];
};

export type ToolCategory = { slug: string; name: string; description: string };

export type Tool = {
  slug: string;
  name: string;
  category: string;
  order: number;
  featured: boolean;
  color: NoteColor;
  icon: string;
  short: string;
  description: string;
  whenToUse: string[];
  related: string[];
};

export type ToolsContent = {
  ui: {
    searchLabel: string;
    searchPlaceholder: string;
    categoryLabel: string;
    all: string;
    sortLabel: string;
    sortBook: string;
    sortAlpha: string;
    count: string;
    empty: string;
    cardCta: string;
    categoryHeading: string;
    whenHeading: string;
    visualPlaceholder: string;
    relatedHeading: string;
    ctaHeading: string;
    ctaAcademy: PageLink;
    ctaBook: PageLink;
    allTools: PageLink;
  };
  categories: ToolCategory[];
  tools: Tool[];
};

const content = {
  pl: {
    site: sitePl as SiteContent,
    home: homePl as HomeContent,
    academy: academyPl as AcademyContent,
    pages: pagesPl as PageContent[],
    tools: toolsPl as ToolsContent,
  },
} satisfies Record<Locale, unknown>;

export const getSite = (lang: Locale) => content[lang].site;
export const getHome = (lang: Locale) => content[lang].home;
export const getAcademy = (lang: Locale) => content[lang].academy;
export const getPages = (lang: Locale) => content[lang].pages;
export const getPage = (lang: Locale, slug: string) =>
  content[lang].pages.find((p) => p.slug === slug);

export const getToolsContent = (lang: Locale) => content[lang].tools;
export const getTool = (lang: Locale, slug: string) =>
  content[lang].tools.tools.find((t) => t.slug === slug);
export const getToolCategory = (lang: Locale, slug: string) =>
  content[lang].tools.categories.find((c) => c.slug === slug);
