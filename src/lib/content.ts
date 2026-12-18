// Jedyna warstwa dostępu do treści. Komponenty nie importują JSON-ów
// bezpośrednio, więc w kroku 2 podmieniamy tylko ten plik na zapytania do CMS.
import type { Locale } from "./i18n";
import sitePl from "@/content/pl/site.json";
import homePl from "@/content/pl/home.json";
import commonPl from "@/content/pl/common.json";
import viewsPl from "@/content/pl/views.json";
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

/** Sekcja zdjęcie + tekst + przycisk. */
export type ImageBlock = { image: Img; title: string; text: string; cta: Cta };
export type Band = { title: string; text: string; cta: Cta };
export type Step = { note: Note; caption: string };

/** Szkolenie w kalendarzu. Na razie brak potwierdzonych terminów (lista pusta). */
export type CalendarEvent = {
  date: string; // RRRR-MM-DD
  level: string; // slug poziomu
  title: string;
  form: string; // "stacjonarnie" | "online"
  place: string;
  page?: string;
};

export type ViewsContent = {
  akademia: {
    hero: { title: string; lead: string; cta: Cta; image: Img };
    levelsTitle: string;
    levelsCta: string;
    growthTitle: string;
    learn: ImageBlock;
    groupsTitle: string;
    cta: Band;
  };
  kalendarz: {
    hero: { title: string; lead: string; note: Note };
    finderTitle: string;
    ui: {
      allLevels: string;
      levelsLabel: string;
      formLabel: string;
      forms: { value: string; label: string }[];
      month: string;
      list: string;
      viewLabel: string;
      prevMonth: string;
      nextMonth: string;
      weekdays: string[];
      months: string[];
      emptyMonth: string;
      emptyList: string;
      clear: string;
    };
    events: CalendarEvent[];
    upcomingTitle: string;
    upcoming: { level: string; status: string; text: string; cta: Cta }[];
    start: ImageBlock;
    org: Band;
  };
  sklep: {
    hero: { title: string; lead: string; note: Note };
    filters: { value: string; label: string }[];
    filtersLabel: string;
    bookKind: string;
    bookText: string;
    training: { kind: string; title: string; text: string; cta: Cta };
    workshopTitle: string;
    workshop: { image?: Img; notes?: Note[]; title: string; text: string; cta: Cta }[];
    practice: ImageBlock;
    contact: Band;
  };
  oMetodzie: {
    hero: { title: string; lead: string; cta: Cta; image: Img };
    howTitle: string;
    howSubtitle: string;
    next: string;
    mechanisms: NoteTab[];
    processTitle: string;
    processSubtitle: string;
    process: Step[];
    space: ImageBlock;
    author: {
      title: string;
      portrait: string;
      name: string;
      text: string;
      stats: { value: string; label: string }[];
      cta: Cta;
    };
    book: Band;
  };
  dlaFirm: {
    hero: { title: string; lead: string; cta: Cta; image: Img };
    formsTitle: string;
    forms: { note: Note; title: string; text: string }[];
    processTitle: string;
    process: Step[];
    real: ImageBlock;
    form: {
      title: string;
      text: string;
      company: string;
      name: string;
      email: string;
      phone: string;
      message: string;
      messagePlaceholder: string;
      privacy: string;
      submit: string;
      notConnected: string;
      required: string;
      invalidEmail: string;
    };
  };
};

const content = {
  pl: {
    site: sitePl as SiteContent,
    home: homePl as HomeContent,
    common: commonPl as CommonContent,
    views: viewsPl as ViewsContent,
    pages: pagesPl as PageContent[],
    tools: toolsPl as ToolsContent,
  },
} satisfies Record<Locale, unknown>;

export const getSite = (lang: Locale) => content[lang].site;
export const getHome = (lang: Locale) => content[lang].home;
export const getCommon = (lang: Locale) => content[lang].common;
export const getViews = (lang: Locale) => content[lang].views;
export const getPages = (lang: Locale) => content[lang].pages;
export const getPage = (lang: Locale, slug: string) =>
  content[lang].pages.find((p) => p.slug === slug);

export const getToolsContent = (lang: Locale) => content[lang].tools;
export const getTool = (lang: Locale, slug: string) =>
  content[lang].tools.tools.find((t) => t.slug === slug);
export const getToolCategory = (lang: Locale, slug: string) =>
  content[lang].tools.categories.find((c) => c.slug === slug);
