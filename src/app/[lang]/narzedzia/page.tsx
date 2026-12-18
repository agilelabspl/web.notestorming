import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StickyNote } from "@/components/StickyNote";
import { ToolsCatalog } from "@/components/tools/ToolsCatalog";
import { CtaBand, CtaButton, Decor, PageHero, PlaceholderBox, SectionTitle } from "@/components/ui";
import { Photo } from "@/components/Photo";
import { getCommon, getPage, getSite, getToolsContent } from "@/lib/content";
import { hasLocale } from "@/lib/i18n";
import { pageHref } from "@/lib/paths";

export async function generateMetadata({ params }: PageProps<"/[lang]/narzedzia">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const page = getPage(lang, "narzedzia");
  return page ? { title: `${page.title} | Notestorming®`, description: page.meta.description } : {};
}

/** Katalog narzędzi wg makiety 01 (01.01–01.06). */
export default async function ToolsPage({ params }: PageProps<"/[lang]/narzedzia">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const page = getPage(lang, "narzedzia");
  if (!page) notFound();
  const site = getSite(lang);
  const data = getToolsContent(lang);
  const common = getCommon(lang);
  const p = data.page;
  const heroNotes = p.hero.notes
    .map((slug) => data.tools.find((t) => t.slug === slug))
    .filter((t) => t !== undefined);

  return (
    <>
      <PageHero
        lang={lang}
        crumbs={[{ label: site.breadcrumbHome, href: pageHref(lang, "") }, { label: page.breadcrumb ?? page.title }]}
        title={p.hero.title}
        lead={p.hero.lead}
        cta={p.hero.cta}
        aside={
          <div className="relative pb-6 pl-6 pr-2 pt-2">
            <Decor />
            <Photo
              base={p.hero.image.src}
              widths={[800, 1200]}
              sizes="(min-width: 1024px) 45vw, 100vw"
              alt={p.hero.image.alt}
              priority
              className="aspect-[59/44] w-full rounded-xl object-cover"
            />
            {heroNotes[0] && (
              <StickyNote
                color={heroNotes[0].color}
                icon={heroNotes[0].icon}
                label={heroNotes[0].name}
                rotate={-7}
                fold="bl"
                className="absolute -bottom-2 left-0 w-[30%]"
                labelClassName="font-bold text-[clamp(0.8rem,0.5rem+0.8vw,1.3rem)]"
              />
            )}
            {heroNotes[1] && (
              <StickyNote
                color={heroNotes[1].color}
                icon={heroNotes[1].icon}
                label={heroNotes[1].name}
                rotate={0}
                fold="tr"
                className="absolute -right-1 bottom-0 w-[27%]"
                labelClassName="font-bold text-[clamp(0.75rem,0.5rem+0.7vw,1.2rem)]"
              />
            )}
          </div>
        }
      />

      <section id="katalog" className="scroll-mt-28 bg-bg-muted py-section">
        <div className="container-site">
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <SectionTitle>{p.catalogTitle}</SectionTitle>
            <p className="text-lead md:mt-4 md:w-[37%]">{p.catalogHint}</p>
          </div>
          <ToolsCatalog data={data} lang={lang} />
        </div>
      </section>

      <section className="bg-white py-section">
        <div className="container-site">
          <div className="grid items-center gap-12 md:grid-cols-2 lg:gap-16">
            <PlaceholderBox label={common.book.cover} className="aspect-[60/43] w-full shadow-[var(--shadow-note)]" />
            <div data-reveal>
              <SectionTitle>{p.bookTitle}</SectionTitle>
              <p className="mt-8 text-lead">{p.bookText}</p>
              <div className="mt-10">
                <CtaButton cta={p.bookCta} lang={lang} size="lg" />
              </div>
            </div>
          </div>
          <CtaBand tone="gray" title={p.academy.title} text={p.academy.text} cta={p.academy.cta} lang={lang} className="mt-8" />
        </div>
      </section>
    </>
  );
}
