// Strona główna wg makiety 00 (sekcje 00.01–00.08, Dok. 4 i mapa architektury).
import type { CommonContent, HomeContent, SiteContent, ToolsContent } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { toolDetailHref, toolsHref } from "@/lib/paths";
import { NoteTabs } from "../NoteTabs";
import { ToolsCarousel } from "../tools/ToolsCarousel";
import { Txt } from "../Txt";
import {
  BrandNote,
  CtaBand,
  CtaButton,
  Decor,
  Figure,
  GroupsList,
  PlaceholderBox,
  SectionTitle,
  stagger,
} from "../ui";

type P = { home: HomeContent; common: CommonContent; site: SiteContent; lang: Locale };

/* 00.01 Poznaj metodę (hero): tekst od razu widoczny, karteczki kolejno się „przyklejają”. */
export function Hero({ home, lang }: P) {
  const h = home.hero;
  return (
    <section className="overflow-hidden bg-white pb-14 pt-10 md:pb-16 md:pt-14">
      <div className="container-site grid items-center gap-12 lg:grid-cols-2">
        <div>
          <SectionTitle as="h1">{h.title}</SectionTitle>
          <p className="mt-8 text-[clamp(1.35rem,1.1rem+0.9vw,2rem)] leading-snug">{h.subtitle}</p>
          <p className="mt-5 text-lead">{h.text}</p>
          <div className="mt-9">
            <CtaButton cta={h.cta} lang={lang} size="lg" />
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[36rem]">
          <Decor />
          <ul className="grid grid-cols-2 gap-5 md:gap-6">
            {h.notes.map((n, i) => (
              <li key={n.label} data-reveal style={stagger(i)}>
                <BrandNote note={n} index={i} labelClassName="text-[clamp(1.2rem,0.7rem+1.7vw,2.6rem)]" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* 00.02 Odkryj korzyści: karteczki jako zakładki, jeden aktywny panel. */
export function Benefits({ home, lang }: P) {
  const b = home.benefits;
  return (
    <section className="bg-bg-muted py-section">
      <div className="container-site">
        <SectionTitle>{b.title}</SectionTitle>
        <p className="mb-10 mt-6 text-lead">{b.subtitle}</p>
        <NoteTabs items={b.items} lang={lang} idBase="korzysci" label={b.title} />
      </div>
    </section>
  );
}

/* 00.03 Poznaj narzędzia: karuzela rzeczywistych narzędzi z katalogu. */
export function ToolsTeaser({ home, lang, tools }: P & { tools: ToolsContent }) {
  const t = home.tools;
  const slides = t.slides
    .map((slug) => tools.tools.find((x) => x.slug === slug))
    .filter((x) => x !== undefined)
    .map((tool) => {
      const detail = toolDetailHref(lang, tool);
      return { tool, href: detail ?? toolsHref(lang), cta: detail ? t.toolCta : t.catalogCta };
    });
  return (
    <section className="bg-white py-section">
      <div className="container-site">
        <SectionTitle center className="mb-8">
          {t.title}
        </SectionTitle>
        <ToolsCarousel slides={slides} labels={{ prev: t.prev, next: t.next, slide: t.slideLabel, region: t.title }} />
        <div className="mt-6 text-center">
          <CtaButton cta={t.all} lang={lang} />
        </div>
      </div>
    </section>
  );
}

/* 00.04 Akademia: zdjęcie i cztery poziomy w kolejności Adept → Master. */
export function Academy({ home, common, site, lang }: P) {
  const a = home.academy;
  return (
    <section className="bg-bg-muted py-section">
      <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Figure image={a.image} caption={site.photoCaption} imgClassName="aspect-[61/43]" />
        <div>
          <SectionTitle>{a.title}</SectionTitle>
          <p className="mt-6 text-lead">{a.text}</p>
          <ul className="mt-8 grid grid-cols-4 gap-3 md:gap-5">
            {common.levels.map((l, i) => (
              <li key={l.slug} data-reveal style={stagger(i)}>
                <BrandNote note={l.note} index={i} labelClassName="text-[clamp(0.7rem,0.5rem+0.6vw,1.1rem)]" />
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <CtaButton cta={a.cta} lang={lang} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* 00.05 Najbliższe szkolenia: bez dat do czasu ich ogłoszenia (nie wymyślamy terminów). */
export function Trainings({ home, common, lang }: P) {
  const t = home.trainings;
  const level = common.levels.find((l) => l.slug === t.level) ?? common.levels[0];
  return (
    <section className="bg-white py-section">
      <div className="container-site">
        <SectionTitle>{t.title}</SectionTitle>
        <div className="mt-6 grid items-center gap-6 rounded-2xl bg-bg-muted p-6 sm:grid-cols-[9rem_1fr] md:grid-cols-[9rem_1fr_auto] md:gap-10 md:px-8" data-reveal>
          <BrandNote note={level.note} index={0} className="w-32 sm:w-36" labelClassName="text-[1.2rem]" />
          <div>
            <h3 className="font-display text-h3 font-extrabold">{level.name}</h3>
            <p className="mt-2 text-body">
              <Txt>{t.text}</Txt>
            </p>
          </div>
          <CtaButton cta={t.cta} lang={lang} />
        </div>
      </div>
    </section>
  );
}

/* 00.06 50 narzędzi w jednej książce. */
export function Book({ home, common, lang }: P) {
  const b = home.book;
  return (
    <section className="bg-bg-muted py-section">
      <div className="container-site grid items-center gap-12 md:grid-cols-[minmax(0,0.85fr)_1fr] lg:gap-20">
        <PlaceholderBox label={common.book.cover} className="aspect-[50/37] w-full shadow-[var(--shadow-note)]" />
        <div data-reveal>
          <SectionTitle>{b.title}</SectionTitle>
          <p className="mt-8 text-lead">{b.text}</p>
          <p className="mt-8 font-display text-[1.2rem] font-bold">{common.book.byline}</p>
          <div className="mt-6">
            <CtaButton cta={b.cta} lang={lang} size="lg" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* 00.07 Notestorming dla organizacji i ludzi + 00.08 CTA dla firm. */
export function Audience({ home, common, lang }: P) {
  const a = home.audience;
  const c = home.business;
  return (
    <section className="bg-white pb-8 pt-section">
      <div className="container-site">
        <SectionTitle>{a.title}</SectionTitle>
        <p className="mb-10 mt-6 text-lead">{a.subtitle}</p>
        <GroupsList items={common.groups} />
        <CtaBand title={c.title} text={c.text} cta={c.cta} lang={lang} className="mt-10" />
      </div>
    </section>
  );
}
