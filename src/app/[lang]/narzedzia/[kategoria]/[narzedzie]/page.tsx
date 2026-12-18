import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { StickyNote } from "@/components/StickyNote";
import { ToolCard } from "@/components/tools/ToolCard";
import {
  CtaBand,
  Decor,
  ImageTextSection,
  InfoCards,
  PageHero,
  PlaceholderBox,
  SectionTitle,
  noteVariant,
  stagger,
} from "@/components/ui";
import { getPage, getSite, getTool, getToolCategory, getToolsContent } from "@/lib/content";
import { hasLocale, locales } from "@/lib/i18n";
import { toolDetailHref, toolsHref } from "@/lib/paths";

export const dynamicParams = false;

/** Podstrony mają tylko narzędzia z polem detail (na razie Diagram Ishikawy, makieta 02). */
export function generateStaticParams() {
  return locales.flatMap((lang) =>
    getToolsContent(lang)
      .tools.filter((t) => t.detail && t.category)
      .map((t) => ({ lang, kategoria: t.category, narzedzie: t.slug })),
  );
}

type Props = PageProps<"/[lang]/narzedzia/[kategoria]/[narzedzie]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, narzedzie } = await params;
  if (!hasLocale(lang)) return {};
  const tool = getTool(lang, narzedzie);
  return tool ? { title: `${tool.name} | Notestorming®`, description: tool.detail?.lead } : {};
}

/** Wzorzec podstrony narzędzia wg makiety 02 (02.01–02.06). */
export default async function ToolPage({ params }: Props) {
  const { lang, kategoria, narzedzie } = await params;
  if (!hasLocale(lang)) notFound();
  const tool = getTool(lang, narzedzie);
  if (!tool?.detail || tool.category !== kategoria) notFound();
  const d = tool.detail;
  const cat = getToolCategory(lang, kategoria);
  const toolsPage = getPage(lang, "narzedzia");
  const { ui, categories, tools } = getToolsContent(lang);
  const site = getSite(lang);
  const catName = Object.fromEntries(categories.map((c) => [c.slug, c.name]));
  const related = d.related.map((slug) => tools.find((t) => t.slug === slug)).filter((t) => t !== undefined);

  return (
    <>
      {/* 02.01 Hero */}
      <PageHero
        lang={lang}
        crumbs={[
          { label: toolsPage?.breadcrumb ?? "Narzędzia", href: toolsHref(lang) },
          ...(cat ? [{ label: cat.name, href: toolsHref(lang, cat.slug) }] : []),
          { label: tool.name },
        ]}
        tag={cat?.name}
        title={tool.name}
        lead={d.lead}
        cta={d.heroCta}
        asideClassName="lg:w-[30%] lg:mr-6"
        aside={
          <div className="relative mx-auto w-[min(100%,20rem)] pt-4">
            <Decor />
            <StickyNote
              color={tool.color}
              icon={tool.icon}
              label={tool.name}
              rotate={-6}
              fold="bl"
              labelClassName="font-bold text-[1.6rem]"
            />
          </div>
        }
      />

      {/* 02.02 Od problemu do jego przyczyn: oryginalny schemat z książki (zastępnik) */}
      <section id="jak-dziala" className="scroll-mt-28 bg-bg-muted pb-10 pt-section">
        <div className="container-site">
          <SectionTitle>{d.howTitle}</SectionTitle>
          <div className="mt-10 grid items-start gap-10 lg:grid-cols-2 lg:gap-24">
            <figure>
              <PlaceholderBox label={d.schema} className="aspect-[5/3] w-full bg-white" />
              <figcaption className="mt-3 text-sm">{d.schemaCaption}</figcaption>
            </figure>
            <div data-reveal>
              <h3 className="font-display text-h3 font-extrabold">{d.howHeading}</h3>
              <p className="mt-4 text-lead">{d.howText}</p>
              <ol className="mt-8 divide-y divide-[#cfcfcf] border-b border-[#cfcfcf]">
                {d.steps.map((s) => (
                  <li key={s} className="flex items-center gap-4 py-3 text-[1.2rem]">
                    <Check aria-hidden className="h-7 w-7 shrink-0" strokeWidth={3.5} />
                    {s}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* 02.03 Kiedy stosować */}
      <section className="bg-white py-section">
        <div className="container-site">
          <SectionTitle className="mb-8">{d.whenTitle}</SectionTitle>
          <InfoCards items={d.when} />
        </div>
      </section>

      {/* 02.04 Informacje widoczne dla wszystkich */}
      <ImageTextSection
        lang={lang}
        image={d.visible.image}
        caption={site.photoCaption}
        title={d.visible.title}
        text={d.visible.text}
        cta={d.visible.cta}
      />

      {/* 02.05 Powiązane narzędzia + 02.06 Akademia i książka */}
      <section className="bg-white pb-8 pt-section">
        <div className="container-site">
          <SectionTitle className="mb-8">{ui.relatedHeading}</SectionTitle>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((t, i) => {
              const v = noteVariant(i + 2);
              return (
                <li key={t.slug} data-reveal style={stagger(i)}>
                  <ToolCard
                    tool={t}
                    href={toolDetailHref(lang, t)}
                    categoryName={catName[t.category] ?? ui.noCategory}
                    cta={ui.cardCta}
                    rotate={v.rotate}
                    fold={v.fold}
                  />
                </li>
              );
            })}
          </ul>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <CtaBand stacked tone="navy" title={d.academy.title} text={d.academy.text} cta={d.academy.cta} lang={lang} />
            <CtaBand stacked tone="gray" title={d.book.title} text={d.book.text} cta={d.book.cta} lang={lang} />
          </div>
        </div>
      </section>
    </>
  );
}
