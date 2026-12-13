import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ImageIcon } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { StickyNote } from "@/components/StickyNote";
import { ToolCard } from "@/components/tools/ToolCard";
import { Txt } from "@/components/Txt";
import { getPage, getSite, getTool, getToolCategory, getToolsContent } from "@/lib/content";
import { hasLocale, locales } from "@/lib/i18n";
import { pageHref, toolsHref } from "@/lib/paths";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) =>
    getToolsContent(lang).tools.map((t) => ({ lang, kategoria: t.category, narzedzie: t.slug })),
  );
}

type Props = PageProps<"/[lang]/narzedzia/[kategoria]/[narzedzie]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, narzedzie } = await params;
  if (!hasLocale(lang)) return {};
  const tool = getTool(lang, narzedzie);
  return tool ? { title: `${tool.name} | Notestorming®` } : {};
}

/** Podstrona narzędzia wg Dok. 2, rozdz. 5. */
export default async function ToolPage({ params }: Props) {
  const { lang, kategoria, narzedzie } = await params;
  if (!hasLocale(lang)) notFound();
  const tool = getTool(lang, narzedzie);
  if (!tool || tool.category !== kategoria) notFound();
  const cat = getToolCategory(lang, kategoria);
  const toolsPage = getPage(lang, "narzedzia");
  const { ui, categories } = getToolsContent(lang);
  const site = getSite(lang);
  const related = tool.related
    .map((slug) => getTool(lang, slug))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));
  const catName = Object.fromEntries(categories.map((c) => [c.slug, c.name]));

  return (
    <>
      <PageHeader
        crumbs={[
          { label: site.breadcrumbHome, href: pageHref(lang, "") },
          { label: toolsPage?.breadcrumb ?? toolsPage?.title ?? "Narzędzia", href: toolsHref(lang) },
          { label: cat?.name ?? kategoria, href: toolsHref(lang, kategoria) },
          { label: tool.name },
        ]}
        title={tool.name}
        lead={tool.description}
        aside={
          <div className="shrink-0 md:mr-[6%]">
            <StickyNote color={tool.color} icon={tool.icon} rotate={-4} className="w-36 md:w-44" />
            <p className="mt-6 text-center text-sm">
              {ui.categoryHeading}:{" "}
              <Link href={toolsHref(lang, kategoria)} className="text-link font-bold text-brand-navy">
                {cat?.name}
              </Link>
            </p>
          </div>
        }
      />

      <div className="container-site grid gap-14 py-section lg:grid-cols-2 lg:gap-20">
        <section>
          <h2 className="mb-6 text-h2 font-black text-brand-navy">{ui.whenHeading}</h2>
          <ul className="space-y-3 text-body">
            {tool.whenToUse.map((item) => (
              <li key={item} className="flex gap-3">
                <span aria-hidden className="mt-2.5 h-2.5 w-2.5 shrink-0 rotate-6 bg-brand-yellow" />
                <span>
                  <Txt>{item}</Txt>
                </span>
              </li>
            ))}
          </ul>
        </section>
        <div className="flex aspect-[4/3] flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-brand-gray bg-bg-muted p-6 text-center">
          <ImageIcon className="h-10 w-10 text-neutral-400" aria-hidden />
          <Txt>{ui.visualPlaceholder}</Txt>
        </div>
      </div>

      <section className="bg-brand-navy py-section text-white">
        <div className="container-site">
          <h2 className="text-h2 font-black">{ui.ctaHeading}</h2>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link href={pageHref(lang, ui.ctaAcademy.page)} className="btn btn-primary">
              {ui.ctaAcademy.label}
            </Link>
            <Link href={pageHref(lang, ui.ctaBook.page)} className="btn btn-secondary ring-2 ring-white/80">
              {ui.ctaBook.label}
            </Link>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-bg-muted py-section">
          <div className="container-site">
            <h2 className="mb-8 text-h2 font-black text-brand-navy">{ui.relatedHeading}</h2>
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((t, i) => (
                <li key={t.slug}>
                  <ToolCard
                    tool={t}
                    href={toolsHref(lang, t.category, t.slug)}
                    categoryName={catName[t.category] ?? t.category}
                    cta={ui.cardCta}
                    rotate={[-2, 3, -1][i % 3]}
                  />
                </li>
              ))}
            </ul>
            <Link href={toolsHref(lang)} className="btn btn-outline mt-10">
              {ui.allTools.label}
            </Link>
          </div>
        </section>
      )}
    </>
  );
}
