import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/PageHeader";
import { RelatedLinks } from "@/components/RelatedLinks";
import { ToolsCatalog } from "@/components/tools/ToolsCatalog";
import { getPage, getSite, getToolCategory, getToolsContent } from "@/lib/content";
import { hasLocale, locales } from "@/lib/i18n";
import { pageHref, toolsHref } from "@/lib/paths";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) =>
    getToolsContent(lang).categories.map((c) => ({ lang, kategoria: c.slug })),
  );
}

type Props = PageProps<"/[lang]/narzedzia/[kategoria]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, kategoria } = await params;
  if (!hasLocale(lang)) return {};
  const cat = getToolCategory(lang, kategoria);
  return cat ? { title: `${cat.name}: narzędzia | Notestorming®` } : {};
}

/** Kategoria narzędzi (poziom 2 wg Dok. 2, rozdz. 2): katalog z ustawionym filtrem. */
export default async function ToolCategoryPage({ params }: Props) {
  const { lang, kategoria } = await params;
  if (!hasLocale(lang)) notFound();
  const cat = getToolCategory(lang, kategoria);
  const tools = getPage(lang, "narzedzia");
  if (!cat || !tools) notFound();
  const site = getSite(lang);

  return (
    <>
      <PageHeader
        crumbs={[
          { label: site.breadcrumbHome, href: pageHref(lang, "") },
          { label: tools.breadcrumb ?? tools.title, href: toolsHref(lang) },
          { label: cat.name },
        ]}
        title={cat.name}
        lead={cat.description}
      />
      <div className="container-site py-section">
        <ToolsCatalog data={getToolsContent(lang)} lang={lang} initialCategory={cat.slug} />
      </div>
      <RelatedLinks links={tools.related.map((r) => ({ label: r.label, href: pageHref(lang, r.page) }))} />
    </>
  );
}
