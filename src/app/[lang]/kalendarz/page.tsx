import { notFound } from "next/navigation";
import { TrainingCalendar } from "@/components/TrainingCalendar";
import { Txt } from "@/components/Txt";
import { BrandNote, CtaBand, CtaButton, Decor, ImageTextSection, PageHero, SectionTitle } from "@/components/ui";
import { getCommon, getSite, getViews } from "@/lib/content";
import { hasLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/meta";
import { pageHref } from "@/lib/paths";

export const generateMetadata = ({ params }: PageProps<"/[lang]/kalendarz">) => pageMetadata(params, "kalendarz");

/** Kalendarz szkoleń wg makiety 04 (04.01–04.06). */
export default async function CalendarPage({ params }: PageProps<"/[lang]/kalendarz">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const v = getViews(lang).kalendarz;
  const { levels } = getCommon(lang);
  const site = getSite(lang);
  const now = new Date();

  return (
    <>
      <PageHero
        lang={lang}
        crumbs={[{ label: site.breadcrumbHome, href: pageHref(lang, "") }, { label: v.hero.title }]}
        title={v.hero.title}
        lead={v.hero.lead}
        asideClassName="lg:w-[20%] lg:mr-4"
        aside={
          <div className="relative mx-auto w-[min(60%,15rem)] lg:w-full">
            <Decor />
            <BrandNote note={v.hero.note} index={0} labelClassName="text-[1.9rem]" />
          </div>
        }
      />

      <section className="bg-bg-muted py-section">
        <div className="container-site">
          <TrainingCalendar
            ui={v.ui}
            levels={levels}
            events={v.events}
            title={v.finderTitle}
            initialYear={now.getFullYear()}
            initialMonth={now.getMonth()}
          />
        </div>
      </section>

      {/* 04.04 Nadchodzące szkolenia: bez dat, dopóki nie zostaną ogłoszone */}
      <section className="bg-white py-section">
        <div className="container-site">
          <SectionTitle className="mb-6">{v.upcomingTitle}</SectionTitle>
          <ul className="space-y-6">
            {v.upcoming.map((u) => {
              const level = levels.find((l) => l.slug === u.level) ?? levels[0];
              return (
                <li key={u.level} data-reveal className="card grid items-center gap-6 p-6 sm:grid-cols-[10rem_1fr] md:grid-cols-[11rem_1fr_auto] md:gap-12 md:px-8">
                  <BrandNote note={level.note} index={0} className="w-36 md:w-44" labelClassName="text-[1.3rem]" />
                  <div>
                    <h3 className="font-display text-h3 font-extrabold">{level.name}</h3>
                    <p className="mt-3 font-display text-[1.2rem] font-bold">{u.status}</p>
                    <p className="mt-2 text-body">
                      <Txt>{u.text}</Txt>
                    </p>
                  </div>
                  <CtaButton cta={u.cta} lang={lang} />
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <ImageTextSection lang={lang} caption={site.photoCaption} {...v.start} />

      <section className="bg-white py-12">
        <div className="container-site">
          <CtaBand title={v.org.title} text={v.org.text} cta={v.org.cta} lang={lang} />
        </div>
      </section>
    </>
  );
}
