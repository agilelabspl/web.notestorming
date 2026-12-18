// Jedyna warstwa dostępu do treści. Komponenty nie importują JSON-ów
// bezpośrednio, więc w kroku 2 podmieniamy tylko ten plik na zapytania do CMS.
import type { Locale } from "./i18n";
import sitePl from "@/content/pl/site.json";
import homePl from "@/content/pl/home.json";
import commonPl from "@/content/pl/common.json";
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

export type Level = {
  slug: string;
  name: string;
  short: string;
  note: Note;
  panelTitle: string;
  panelText: string;
  cardText: string;
};

export type CommonContent = {
  groups: { title: string; text: string }[];
  levels: Level[];
  book: { title: string; subtitle: string; byline: string; cover: string; publisherCta: Cta };
};

/** Pozycja przełącznika z karteczkami (korzyści, mechanizmy). */
export type NoteTab = { note: Note; title: string; text: string; cta?: Cta };

export type HomeContent = {
  meta: { title: string; description: string };
  hero: { title: string; subtitle: string; text: string; cta: Cta; notes: Note[] };
  benefits: { title: string; subtitle: string; items: NoteTab[] };
  tools: {
    title: string;
    slides: string[];
    toolCta: string;
    catalogCta: string;
    prev: string;
    next: string;
    slideLabel: string;
    all: Cta;
  };
  academy: { title: string; text: string; image: Img; cta: Cta };
  trainings: { title: string; level: string; text: string; cta: Cta };
  book: { title: string; text: string; cta: Cta };
  audience: { title: string; subtitle: string };
  business: { title: string; text: string; cta: Cta };
};

export type PageBlock =
  | { type: "text"; heading?: string; paragraphs: string[] }
  | { type: "list"; heading?: string; items: string[] }
  | { type: "cards"; heading?: string; items: { title: string; text: string }[] }
  | { type: "faq"; heading?: string; items: { q: string; a: string }[] }
  | { type: "placeholder"; heading?: string; text: string };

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

export type ToolDetail = {
  lead: string;
  heroCta: Cta;
  howTitle: string;
  schema: string;
  schemaCaption: string;
  howHeading: string;
  howText: string;
  steps: string[];
  whenTitle: string;
  when: { title: string; text: string }[];
  visible: { image: Img; title: string; text: string; cta: Cta };
  related: string[];
  academy: { title: string; text: string; cta: Cta };
  book: { title: string; text: string; cta: Cta };
};

export type Tool = {
  slug: string;
  name: string;
  /** "" = kategoria jeszcze nieznana (dane zastępcze) */
  category: string;
  order: number;
  color: NoteColor;
  icon: string;
  short: string;
  description?: string;
  /** Tylko narzędzia z podstroną (na razie Diagram Ishikawy). */
  detail?: ToolDetail;
};

export type ToolsUi = {
  searchLabel: string;
  searchPlaceholder: string;
  categoryLabel: string;
  all: string;
  sortLabel: string;
  sortBook: string;
  sortAlpha: string;
  count: string;
  range: string;
  empty: string;
  clear: string;
  cardCta: string;
  noCategory: string;
  pagePrev: string;
  pageNext: string;
  pageLabel: string;
  pagination: string;
  perPage: number;
  relatedHeading: string;
  allTools: PageLink;
};

export type ToolsContent = {
  page: {
    hero: { title: string; lead: string; cta: Cta; image: Img; notes: string[] };
    catalogTitle: string;
    catalogHint: string;
    bookTitle: string;
    bookText: string;
    bookCta: Cta;
    academy: { title: string; text: string; cta: Cta };
  };
  ui: ToolsUi;
  categories: ToolCategory[];
  tools: Tool[];
};

const content = {
  pl: {
    site: sitePl as SiteContent,
    home: homePl as HomeContent,
    common: commonPl as CommonContent,
    pages: pagesPl as PageContent[],
    tools: toolsPl as ToolsContent,
  },
} satisfies Record<Locale, unknown>;

export const getSite = (lang: Locale) => content[lang].site;
export const getHome = (lang: Locale) => content[lang].home;
export const getCommon = (lang: Locale) => content[lang].common;
export const getPages = (lang: Locale) => content[lang].pages;
export const getPage = (lang: Locale, slug: string) =>
  content[lang].pages.find((p) => p.slug === slug);

export const getToolsContent = (lang: Locale) => content[lang].tools;
export const getTool = (lang: Locale, slug: string) =>
  content[lang].tools.tools.find((t) => t.slug === slug);
export const getToolCategory = (lang: Locale, slug: string) =>
  content[lang].tools.categories.find((c) => c.slug === slug);
