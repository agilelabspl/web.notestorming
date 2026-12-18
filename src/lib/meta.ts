import type { Metadata } from "next";
import { getPage } from "./content";
import { hasLocale } from "./i18n";

/** Metadane podstrony z pages.json (tytuł, opis). */
export async function pageMetadata(params: Promise<{ lang: string }>, slug: string): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const page = getPage(lang, slug);
  return page ? { title: `${page.breadcrumb ?? page.title} | Notestorming®`, description: page.meta.description } : {};
}
