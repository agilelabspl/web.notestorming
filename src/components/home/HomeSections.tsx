// 10 sekcji strony głównej wg Dokumentu 2 (rozdz. 3), treści z Dokumentu 3 (rozdz. 5).
import Link from "next/link";
import { ArrowRight, BookOpen, CalendarDays } from "lucide-react";
import type { AcademyContent, HomeContent, ToolsContent } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { pageHref, toolsHref } from "@/lib/paths";
import { AcademyPath } from "../AcademyPath";
import { Icon } from "../icons";
import { NewsletterForm } from "../NewsletterForm";
import { Photo } from "../Photo";
import { StickyNote } from "../StickyNote";
import { ToolCard } from "../tools/ToolCard";
import { Txt } from "../Txt";

type P = { home: HomeContent; lang: Locale };

function SectionHead({ title, subtitle, dark = false }: { title: string; subtitle?: string; dark?: boolean }) {
  return (
    <div className="mb-10 max-w-3xl md:mb-14">
      <h2 className={`text-h2 font-black ${dark ? "text-white" : "text-brand-navy"}`}>
        <Txt>{title}</Txt>
      </h2>
      {subtitle && (
        <p className={`mt-4 text-body ${dark ? "text-white/85" : "text-neutral-700"}`}>
          <Txt>{subtitle}</Txt>
        </p>
      )}
    </div>
  );
}

function MoreLink({ lang, page, label, dark = false }: { lang: Locale; page: string; label: string; dark?: boolean }) {
  return (
    <Link href={pageHref(lang, page)} className={`btn ${dark ? "btn-primary" : "btn-outline"} mt-10 gap-2`}>
      {label} <ArrowRight className="h-4 w-4" />
    </Link>
  );
}

/* 1. Hero */
export function Hero({ home, lang }: P) {
  const h = home.hero;
  return (
    <section className="relative isolate flex min-h-[calc(100svh-72px)] items-center overflow-hidden py-20 text-white">
      <Photo
        base={h.image.src}
        widths={[800, 1920]}
        sizes="100vw"
        alt={h.image.alt}
        priority
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />
      {/* Granatowa nakładka 60-70% (Dok. 3, rozdz. 5) */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-brand-navy/70" />
      <div className="container-site">
        <div className="max-w-3xl">
          <h1 className="text-h1 font-black">{h.title}</h1>
          <p className="mt-6 max-w-2xl text-body text-white/90">{h.subtitle}</p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link href={pageHref(lang, h.primary.page)} className="btn btn-primary">
              {h.primary.label}
            </Link>
            <Link href={pageHref(lang, h.secondary.page)} className="btn btn-secondary ring-2 ring-white/80">
              {h.secondary.label}
            </Link>
          </div>
        </div>
      </div>
      {/* dekoracyjne karteczki (desktop) */}
      <div aria-hidden className="pointer-events-none absolute bottom-16 right-[6%] hidden w-64 xl:block">
        <StickyNote color="yellow" icon="lightbulb" rotate={-6} className="w-40" />
        <StickyNote color="gray" icon="target" rotate={5} fold="tl" className="-mt-10 ml-28 w-32" />
      </div>
    </section>
  );
}

/* 2. Czym jest Notestorming? */
export function About({ home, lang }: P) {
  const a = home.about;
  return (
    <section className="py-section">
      <div className="container-site grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="text-h2 font-black text-brand-navy">{a.title}</h2>
          <p className="mt-6 text-body text-neutral-800">{a.text}</p>
          <MoreLink lang={lang} page={a.cta.page} label={a.cta.label} />
        </div>
        <div className="relative pb-24 md:pb-20">
          <Photo
            base={a.image.src}
            widths={[800, 1200]}
            sizes="(min-width: 1024px) 50vw, 100vw"
            alt={a.image.alt}
            className="aspect-[4/3] w-full rounded-xl object-cover shadow-card"
          />
          {/* karteczki nachodzą na zdjęcie (overlapping, Dok. 1, rozdz. 10) */}
          <div className="absolute -bottom-2 left-0 right-0 grid grid-cols-4 gap-3 px-2 md:gap-5 md:px-6">
            {a.notes.map((n, i) => (
              <StickyNote
                key={n.label}
                color={n.color}
                icon={n.icon}
                label={n.label}
                rotate={[-4, 3, -2, 4][i]}
                fold={(["br", "bl", "tr", "br"] as const)[i]}
                size="sm"
                labelClassName="text-[clamp(0.7rem,0.55rem+0.6vw,1.05rem)]"
              />
            ))}
          </div>
          <p className="absolute -bottom-12 left-0 text-xs text-neutral-500">
            <Txt>{a.notesNote}</Txt>
          </p>
        </div>
      </div>
    </section>
  );
}

/* 3. Narzędzia (teaser): wyróżnione narzędzia z tools.json */
export function Tools({ home, lang, tools }: P & { tools: ToolsContent }) {
  const t = home.tools;
  const catName = Object.fromEntries(tools.categories.map((c) => [c.slug, c.name]));
  const featured = tools.tools.filter((x) => x.featured).sort((a, b) => a.order - b.order);
  return (
    <section className="bg-bg-muted py-section">
      <div className="container-site">
        <SectionHead title={t.title} subtitle={t.subtitle} />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((tool, i) => (
            <li key={tool.slug}>
              <ToolCard
                tool={tool}
                href={toolsHref(lang, tool.category, tool.slug)}
                categoryName={catName[tool.category] ?? tool.category}
                cta={tools.ui.cardCta}
                rotate={[-3, 2, -1, 3, -2, 1][i % 6]}
              />
            </li>
          ))}
        </ul>
        <MoreLink lang={lang} page={t.cta.page} label={t.cta.label} />
      </div>
    </section>
  );
}

/* 4. Dla kogo? */
export function Audience({ home, lang }: P) {
  const a = home.audience;
  return (
    <section className="py-section">
      <div className="container-site">
        <SectionHead title={a.title} subtitle={a.subtitle} />
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {a.items.map((g) => (
            <li key={g.title} className="card flex flex-col p-7">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-[3px] bg-brand-yellow text-black shadow-note">
                <Icon name={g.icon} className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-lg font-black text-brand-navy">{g.title}</h3>
              <p className="mt-2 flex-1 text-neutral-700">{g.text}</p>
              <Link href={pageHref(lang, g.page)} className="text-link mt-4 inline-flex items-center gap-1 font-bold text-brand-navy">
                {a.linkLabel} <ArrowRight className="h-4 w-4" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* 5. Akademia (stepper) */
export function Academy({ home, lang, academy }: P & { academy: AcademyContent }) {
  const a = home.academy;
  return (
    <section className="relative overflow-hidden bg-brand-navy py-section">
      <div className="container-site">
        <SectionHead title={a.title} subtitle={a.subtitle} dark />
        <AcademyPath academy={academy} lang={lang} dark />
        <div className="text-center">
          <MoreLink lang={lang} page={a.cta.page} label={a.cta.label} dark />
        </div>
      </div>
    </section>
  );
}

/* 6. Najbliższe szkolenia */
export function Trainings({ home, lang }: P) {
  const t = home.trainings;
  return (
    <section className="py-section">
      <div className="container-site">
        <SectionHead title={t.title} />
        <div className="card grid gap-8 p-8 md:grid-cols-[auto_1fr] md:items-start md:p-10">
          <CalendarDays className="h-12 w-12 text-brand-navy" strokeWidth={2} aria-hidden />
          <div>
            <p className="text-body font-bold">{t.empty}</p>
            <div className="mt-6 max-w-xl">
              <NewsletterForm forms={home.forms} withName={false} />
            </div>
          </div>
        </div>
        <MoreLink lang={lang} page={t.cta.page} label={t.cta.label} />
      </div>
    </section>
  );
}

/* 7. Książka */
export function Book({ home, lang }: P) {
  const b = home.book;
  return (
    <section className="bg-bg-yellow-soft py-section">
      <div className="container-site grid items-center gap-14 md:grid-cols-[2fr_3fr] lg:gap-20">
        {/* Zastępnik okładki do czasu otrzymania pliku */}
        <div className="mx-auto w-full max-w-72">
          <div className="relative aspect-[2/3] -rotate-3 rounded-r-lg rounded-l-sm bg-brand-navy p-6 text-white shadow-[8px_12px_28px_rgba(0,0,0,0.25)]">
            <span aria-hidden className="absolute inset-y-0 left-3 w-px bg-white/20" />
            <BookOpen className="h-10 w-10 text-brand-yellow" aria-hidden />
            <p className="mt-6 text-2xl font-black leading-tight">Notestorming.</p>
            <p className="text-xl leading-tight">Atlas narzędzi</p>
            <p className="absolute bottom-6 left-6 right-6 text-xs text-white/80">
              <Txt>{b.coverPlaceholder}</Txt>
            </p>
          </div>
        </div>
        <div>
          <h2 className="text-h2 font-black text-brand-navy">{b.title}</h2>
          <p className="mt-6 text-body">{b.text}</p>
          <p className="mt-4 text-sm text-neutral-700">
            <Txt>{b.availability}</Txt>
          </p>
          <Link href={pageHref(lang, b.cta.page)} className="btn btn-primary mt-8">
            {b.cta.label}
          </Link>
        </div>
      </div>
    </section>
  );
}

/* 8. Zaufali nam */
export function Trust({ home }: P) {
  const t = home.trust;
  return (
    <section className="py-section">
      <div className="container-site">
        <SectionHead title={t.title} />
        <dl className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {t.counters.map((c) => (
            <div key={c.label} className="flex flex-col-reverse border-l-4 border-brand-yellow pl-5">
              <dt className="mt-1 text-neutral-700">
                <Txt>{c.label}</Txt>
              </dt>
              <dd className="text-5xl font-black text-brand-navy">
                <Txt>{c.value}</Txt>
              </dd>
            </div>
          ))}
        </dl>
        <div className="mt-14">
          <p className="mb-5 text-sm">
            <Txt>{t.logosNote}</Txt>
          </p>
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {Array.from({ length: t.logosCount }).map((_, i) => (
              <li key={i} className="flex h-20 items-center justify-center rounded-lg border border-dashed border-brand-gray text-sm text-neutral-500">
                logo
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* 9. Z bloga */
export function Blog({ home, lang }: P) {
  const b = home.blog;
  return (
    <section className="bg-bg-muted py-section">
      <div className="container-site">
        <SectionHead title={b.title} />
        <p className="-mt-8 mb-10 text-sm">
          <Txt>{`[${b.note}]`}</Txt>
        </p>
        <ul className="grid gap-8 md:grid-cols-3">
          {b.items.map((post, i) => (
            <li key={i} className="card overflow-hidden">
              <div className="aspect-[16/9] bg-brand-gray/40" />
              <div className="p-6">
                <p className="text-sm text-neutral-600">
                  <Txt>{post.date}</Txt>
                </p>
                <h3 className="mt-2 text-lg font-black text-brand-navy">
                  <Txt>{post.title}</Txt>
                </h3>
                <p className="mt-2 text-neutral-700">
                  <Txt>{post.lead}</Txt>
                </p>
              </div>
            </li>
          ))}
        </ul>
        <MoreLink lang={lang} page={b.cta.page} label={b.cta.label} />
      </div>
    </section>
  );
}

/* 10. Newsletter */
export function Newsletter({ home, lang }: P) {
  const n = home.newsletter;
  return (
    <section id="newsletter" className="scroll-mt-20 bg-brand-yellow py-section text-black">
      <div className="container-site grid gap-10 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="text-h2 font-black">{n.title}</h2>
          <p className="mt-4 text-body">{n.text}</p>
          <Link href={pageHref(lang, n.question.page)} className="mt-6 inline-flex items-center gap-1 font-bold underline underline-offset-4">
            {n.question.label} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <NewsletterForm forms={home.forms} />
      </div>
    </section>
  );
}
