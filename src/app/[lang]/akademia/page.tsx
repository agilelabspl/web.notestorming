import { notFound } from "next/navigation";
import { NoteTabs } from "@/components/NoteTabs";
import { CtaBand, Decor, Figure, GroupsList, ImageTextSection, InfoCards, PageHero, SectionTitle } from "@/components/ui";
import { getCommon, getSite, getViews } from "@/lib/content";
import { hasLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/meta";
import { asset, pageHref } from "@/lib/paths";

export const generateMetadata = ({ params }: PageProps<"/[lang]/akademia">) => pageMetadata(params, "akademia");

/** Akademia Notestormingu wg makiety 03 (03.01–03.06). */
export default async function AcademyPage({ params }: PageProps<"/[lang]/akademia">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const v = getViews(lang).akademia;
  const { levels, groups } = getCommon(lang);
  const site = getSite(lang);
  const calendar = asset(pageHref(lang, "kalendarz"));

  return (
    <>
      <PageHero
        lang={lang}
        crumbs={[{ label: site.breadcrumbHome, href: pageHref(lang, "") }, { label: v.hero.title }]}
        title={v.hero.title}
        lead={v.hero.lead}
        cta={v.hero.cta}
        aside={
          <div className="relative">
            <Decor />
            <Figure image={v.hero.image} caption={site.photoCaption} imgClassName="aspect-[61/43]" priority />
          </div>
        }
      />

      {/* 03.02 Cztery poziomy: zakładki, panel z CTA do kalendarza z filtrem poziomu */}
      <section id="poziomy" className="scroll-mt-28 bg-bg-muted py-section">
        <div className="container-site">
          <SectionTitle center className="mb-10">
            {v.levelsTitle}
          </SectionTitle>
          <NoteTabs
            lang={lang}
            idBase="poziomy"
            label={v.levelsTitle}
            captions={levels.map((l) => l.name)}
            items={levels.map((l) => ({
              note: l.note,
              title: l.panelTitle,
              text: l.panelText,
              cta: { label: v.levelsCta, href: `${calendar}?poziom=${l.slug}` },
            }))}
          />
        </div>
      </section>

      {/* 03.03 Jak się rozwijasz? */}
      <section className="bg-white py-section">
        <div className="container-site">
          <SectionTitle className="mb-8">{v.growthTitle}</SectionTitle>
          <InfoCards cols={4} items={levels.map((l) => ({ title: l.short, text: l.cardText }))} />
        </div>
      </section>

      {/* 03.04 Ucz się poprzez działanie */}
      <ImageTextSection lang={lang} caption={site.photoCaption} {...v.learn} />

      {/* 03.05 Dla kogo + 03.06 CTA kalendarz */}
      <section className="bg-white pb-16 pt-section">
        <div className="container-site">
          <SectionTitle className="mb-10">{v.groupsTitle}</SectionTitle>
          <GroupsList items={groups} />
          <CtaBand title={v.cta.title} text={v.cta.text} cta={v.cta.cta} lang={lang} className="mt-16" />
        </div>
      </section>
    </>
  );
}
