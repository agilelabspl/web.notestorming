import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/PageHeader";
import { RelatedLinks } from "@/components/RelatedLinks";
import { ToolsCatalog } from "@/components/tools/ToolsCatalog";
import { getPage, getSite, getToolsContent } from "@/lib/content";
import { hasLocale } from "@/lib/i18n";
import { pageHref } from "@/lib/paths";

export async function generateMetadata({ params }: PageProps<"/[lang]/narzedzia">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const page = getPage(lang, "narzedzia");
  return page ? { title: `${page.title} | Notestorming®`, description: page.meta.description } : {};
}

export default async function ToolsPage({ params }: PageProps<"/[lang]/narzedzia">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const page = getPage(lang, "narzedzia");
  if (!page) notFound();
  const site = getSite(lang);

  return (
    <>
      <PageHeader
        crumbs={[{ label: site.breadcrumbHome, href: pageHref(lang, "") }, { label: page.breadcrumb ?? page.title }]}
        title={page.title}
        lead={page.lead}
      />
      <div className="container-site py-section">
        <ToolsCatalog data={getToolsContent(lang)} lang={lang} />
      </div>
      <RelatedLinks links={page.related.map((r) => ({ label: r.label, href: pageHref(lang, r.page) }))} />
    </>
  );
}
