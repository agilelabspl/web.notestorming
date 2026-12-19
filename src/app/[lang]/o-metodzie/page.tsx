import { notFound } from "next/navigation";
import { NoteTabs } from "@/components/NoteTabs";
import { Photo } from "@/components/Photo";
import {
  BarLink,
  BookCover,
  CtaButton,
  Decor,
  Figure,
  ImageTextSection,
  NoteSteps,
  PageHero,
  SectionTitle,
} from "@/components/ui";
import { getCommon, getSite, getViews } from "@/lib/content";
import { hasLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/meta";
import { pageHref } from "@/lib/paths";

export const generateMetadata = ({ params }: PageProps<"/[lang]/o-metodzie">) => pageMetadata(params, "o-metodzie");

/** O metodzie wg makiety 06 (06.01–06.06). */
export default async function MethodPage({ params }: PageProps<"/[lang]/o-metodzie">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const v = getViews(lang).oMetodzie;
  const { book } = getCommon(lang);
  const site = getSite(lang);
  const a = v.author;

  return (
    <>
      <PageHero
        lang={lang}
        crumbs={[{ label: site.breadcrumbHome, href: pageHref(lang, "") }, { label: "O metodzie" }]}
        title={v.hero.title}
        lead={v.hero.lead}
        cta={v.hero.cta}
        aside={
          <div className="relative">
            <Decor />
            <Figure image={v.hero.image} caption={site.photoCaption} imgClassName="aspect-[61/42]" priority />
          </div>
        }
      />

      {/* 06.02 Cztery mechanizmy: zakładki, przycisk Dalej zmienia aktywną pozycję */}
      <section id="jak-to-dziala" className="scroll-mt-28 bg-bg-muted py-section">
        <div className="container-site">
          <SectionTitle>{v.howTitle}</SectionTitle>
          <p className="mb-10 mt-6 text-lead">{v.howSubtitle}</p>
          <NoteTabs items={v.mechanisms} lang={lang} idBase="mechanizmy" label={v.howTitle} panelNote nextLabel={v.next} />
        </div>
      </section>

      {/* 06.03 Od problemu do rozwiązania */}
      <section className="bg-white py-section">
        <div className="container-site">
          <SectionTitle>{v.processTitle}</SectionTitle>
          <p className="mb-10 mt-6 text-lead">{v.processSubtitle}</p>
          <NoteSteps steps={v.process} />
        </div>
      </section>

      {/* 06.04 Wspólna przestrzeń myślenia */}
      <ImageTextSection lang={lang} caption={site.photoCaption} {...v.space} />

      {/* 06.05 Autor + 06.06 książka */}
      <section className="bg-white pb-16 pt-section">
        <div className="container-site">
          <SectionTitle className="mb-8">{a.title}</SectionTitle>
          <div className="grid items-start gap-10 md:grid-cols-[minmax(0,22rem)_1fr] md:gap-14" data-reveal>
            <Photo base={a.portrait.src} widths={[554]} sizes="(min-width: 768px) 22rem, 100vw" alt={a.portrait.alt} className="aspect-square w-full rounded-2xl object-cover" />
            <div>
              <h3 className="font-display text-h3 font-extrabold">{a.name}</h3>
              <p className="mt-5 text-lead">{a.text}</p>
              <dl className="mt-8 grid grid-cols-3 gap-6">
                {a.stats.map((s) => (
                  <div key={s.label} className="flex flex-col-reverse">
                    <dt className="mt-2 text-[1.1rem]">{s.label}</dt>
                    <dd className="font-display text-[clamp(1.8rem,1.2rem+2vw,3rem)] font-extrabold leading-none">{s.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-8">
                <BarLink cta={a.cta} lang={lang} />
              </div>
            </div>
          </div>

          <div className="mt-6 grid items-center gap-8 rounded-2xl bg-bg-muted p-6 sm:grid-cols-[minmax(0,16rem)_1fr] md:gap-10 md:p-8" data-reveal>
            <BookCover image={book.image} sizes="16rem" />
            <div>
              <h2 className="font-display text-h3 font-extrabold">{v.book.title}</h2>
              <p className="mt-3 text-lead">{v.book.text}</p>
              <div className="mt-6">
                <CtaButton cta={v.book.cta} lang={lang} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
