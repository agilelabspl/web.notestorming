// Jedyna warstwa dostępu do treści. Komponenty nie importują JSON-ów
// bezpośrednio, więc w kroku 2 podmieniamy tylko ten plik na zapytania do CMS.
import type { Locale } from "./i18n";
import sitePl from "@/content/pl/site.json";
import homePl from "@/content/pl/home.json";
import academyPl from "@/content/pl/academy.json";
import pagesPl from "@/content/pl/pages.json";

export type NoteColor = "yellow" | "navy" | "gray" | "black";

/** Link do podstrony: page = slug z pages.json, "" = strona główna. */
export type PageLink = { label: string; page: string };

export type SiteContent = {
  brand: string;
  logoAlt: string;
  header: {
    groups: { label: string; children: PageLink[] }[];
    items: PageLink[];
    cta: PageLink;
    menuOpen: string;
    menuClose: string;
  };
  footer: {
    navHeading: string;
    nav: PageLink[];
    contactHeading: string;
    contact: string[];
    socialHeading: string;
    social: { label: string; href: string }[];
    newsletterHeading: string;
    newsletterText: string;
    newsletterLink: string;
    copyright: string;
    trademark: string;
    privacy: PageLink;
  };
  breadcrumbHome: string;
};

type Img = { src: string; alt: string };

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
  tools: { title: string; subtitle: string; items: { name: string; text: string; color: NoteColor }[]; cta: PageLink };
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
  title: string;
  breadcrumb?: string;
  meta: { description: string };
  lead: string;
  blocks: PageBlock[];
  related: PageLink[];
};

const content = {
  pl: {
    site: sitePl as SiteContent,
    home: homePl as HomeContent,
    academy: academyPl as AcademyContent,
    pages: pagesPl as PageContent[],
  },
} satisfies Record<Locale, unknown>;

export const getSite = (lang: Locale) => content[lang].site;
export const getHome = (lang: Locale) => content[lang].home;
export const getAcademy = (lang: Locale) => content[lang].academy;
export const getPages = (lang: Locale) => content[lang].pages;
export const getPage = (lang: Locale, slug: string) =>
  content[lang].pages.find((p) => p.slug === slug);
