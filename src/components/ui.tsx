// Wspólne klocki widoków z makiet 00–07 (Dok. 4: komponenty wspólne G.01–G.06).
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import type { Cta, Img, Note } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { pageHref } from "@/lib/paths";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";
import { Photo } from "./Photo";
import { StickyNote } from "./StickyNote";
import { Txt } from "./Txt";

/** Zróżnicowane obroty i zagięcia karteczek w rzędzie, jak w makietach. */
const NOTE_VARIANTS = [
  { rotate: -4, fold: "bl" },
  { rotate: 2, fold: "tl" },
  { rotate: 0, fold: "tr" },
  { rotate: 4, fold: "tl" },
  { rotate: -3, fold: "bl" },
] as const;

export const noteVariant = (i: number) => NOTE_VARIANTS[i % NOTE_VARIANTS.length];

/** Karteczka z treści JSON, z wariantem kształtu wg pozycji w rzędzie. */
export function BrandNote({
  note,
  index = 0,
  className = "",
  labelClassName = "text-[clamp(1rem,0.6rem+1.15vw,1.95rem)]",
}: {
  note: Note;
  index?: number;
  className?: string;
  labelClassName?: string;
}) {
  const v = noteVariant(index);
  return (
    <StickyNote
      color={note.color}
      icon={note.icon}
      label={note.label}
      rotate={v.rotate}
      fold={v.fold}
      className={className}
      labelClassName={`font-bold ${labelClassName}`}
    />
  );
}

/** Opóźnienie kaskady dla elementu z data-reveal. */
export const stagger = (i: number) => ({ "--i": i }) as CSSProperties;

/** Przycisk z treści. Bez adresu: zaślepka (wygląda jak przycisk, nie jest linkiem). */
export function CtaButton({
  cta,
  lang,
  arrow = "right",
  size = "md",
  className = "",
}: {
  cta: Cta;
  lang: Locale;
  arrow?: "right" | "down";
  size?: "md" | "lg";
  className?: string;
}) {
  const Arrow = arrow === "down" ? ArrowDown : ArrowRight;
  const cls = `btn btn-primary ${size === "lg" ? "btn-lg" : ""} ${className}`;
  const inner = (
    <>
      {cta.label}
      <Arrow className="h-4 w-4 shrink-0" strokeWidth={3} aria-hidden />
    </>
  );
  if (cta.page !== undefined) {
    return (
      <Link href={pageHref(lang, cta.page)} className={cls}>
        {inner}
      </Link>
    );
  }
  if (cta.href) {
    const external = cta.href.startsWith("http");
    return (
      <a href={cta.href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {inner}
      </a>
    );
  }
  return (
    <span className="inline-flex flex-col items-start gap-1.5">
      <span className={`btn btn-stub ${size === "lg" ? "btn-lg" : ""} ${className}`} aria-disabled="true">
        {inner}
      </span>
      <span className="text-sm">
        <Txt>{cta.stubNote ?? "[adres: UZUPEŁNIJ]"}</Txt>
      </span>
    </span>
  );
}

/** Link tekstowy z żółtą belką. */
export function BarLink({ cta, lang }: { cta: Cta; lang: Locale }) {
  const inner = (
    <>
      {cta.label} <ArrowRight className="h-4 w-4" strokeWidth={3} aria-hidden />
    </>
  );
  if (cta.page !== undefined)
    return (
      <Link href={pageHref(lang, cta.page)} className="bar-link">
        {inner}
      </Link>
    );
  if (cta.href)
    return (
      <a href={cta.href} className="bar-link">
        {inner}
      </a>
    );
  return (
    <span className="bar-link opacity-70" aria-disabled="true">
      {cta.label} <Txt>{cta.stubNote ?? "[adres: UZUPEŁNIJ]"}</Txt>
    </span>
  );
}

/** Nagłówek z żółtą belką pod spodem. */
export function SectionTitle({
  children,
  as: Tag = "h2",
  center = false,
  size,
  className = "",
  id,
}: {
  children: string;
  as?: "h1" | "h2";
  /** "md": mniejszy nagłówek w sekcjach zdjęcie + tekst (jak w makietach). */
  size?: "md";
  center?: boolean;
  className?: string;
  id?: string;
}) {
  return (
    <Tag
      id={id}
      className={`title-bar font-extrabold text-brand-navy ${size === "md" ? "text-[clamp(1.6rem,1.1rem+1.6vw,2.75rem)] leading-[1.15]" : Tag === "h1" ? "text-h1" : "text-h2"} ${
        center ? "title-bar-center text-center" : ""
      } ${className}`}
    >
      <Txt>{children}</Txt>
    </Tag>
  );
}

/** Dwa małe kwadraty marki w prawym górnym rogu hero. */
export function Decor() {
  return (
    <span aria-hidden className="pointer-events-none absolute -right-1 -top-6 hidden md:block">
      <span className="absolute right-8 top-0 h-6 w-6 bg-brand-yellow" />
      <span className="absolute right-0 top-8 h-5 w-5 bg-brand-navy" />
    </span>
  );
}

/** Zdjęcie ilustracyjne z podpisem (Dok. 3: zdjęcia AI tylko jako nastrój). */
export function Figure({
  image,
  caption,
  className = "",
  imgClassName = "aspect-[3/2]",
  priority = false,
  sizes = "(min-width: 1024px) 45vw, 100vw",
}: {
  image: Img;
  caption: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <figure className={className}>
      <Photo
        base={image.src}
        widths={[800, 1200]}
        sizes={sizes}
        alt={image.alt}
        priority={priority}
        className={`w-full rounded-xl object-cover ${imgClassName}`}
      />
      <figcaption className="mt-2 text-sm text-neutral-600">{caption}</figcaption>
    </figure>
  );
}

/** Pole zastępcze dla brakującej grafiki (okładka, portret, schemat). */
export function PlaceholderBox({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div className={`placeholder-box ${className}`} role="img" aria-label={label}>
      <Txt>{label}</Txt>
    </div>
  );
}

/** Zdjęcie książki (plik od Pawła, 1041 px szerokości: bez powiększania). */
export function BookCover({ image, className = "", sizes = "(min-width: 768px) 40vw, 100vw" }: { image: Img; className?: string; sizes?: string }) {
  return <Photo base={image.src} widths={[800, 1041]} sizes={sizes} alt={image.alt} className={`aspect-[1041/712] w-full object-contain ${className}`} />;
}

/** Hero podstrony: tekst po lewej, zdjęcie lub karteczka po prawej. */
export function PageHero({
  crumbs,
  title,
  lead,
  cta,
  ctaArrow = "down",
  lang,
  aside,
  tag,
  asideClassName = "lg:w-[46%]",
}: {
  crumbs?: Crumb[];
  title: string;
  lead: string;
  cta?: Cta;
  ctaArrow?: "right" | "down";
  lang: Locale;
  aside?: ReactNode;
  tag?: string;
  asideClassName?: string;
}) {
  return (
    <section className="overflow-hidden bg-white pb-12 pt-8 md:pb-16 md:pt-10">
      <div className="container-site">
        {crumbs && <Breadcrumbs items={crumbs} />}
        <div className="mt-6 flex flex-col gap-10 lg:mt-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="lg:max-w-[50%]">
            {tag && (
              <p className="mb-5 inline-block rounded-full bg-bg-muted px-5 py-2 font-display text-[1.05rem] font-bold">
                {tag}
              </p>
            )}
            <SectionTitle as="h1">{title}</SectionTitle>
            <p className="mt-6 text-lead">
              <Txt>{lead}</Txt>
            </p>
            {cta && (
              <div className="mt-8">
                <CtaButton cta={cta} lang={lang} arrow={ctaArrow} size="lg" />
              </div>
            )}
          </div>
          {aside && <div className={`relative ${asideClassName}`}>{aside}</div>}
        </div>
      </div>
    </section>
  );
}

/** Pas z wezwaniem do działania: granatowy lub szary, przycisk po prawej. */
export function CtaBand({
  title,
  text,
  cta,
  lang,
  tone = "navy",
  stacked = false,
  className = "",
}: {
  title: string;
  text: string;
  cta: Cta;
  lang: Locale;
  tone?: "navy" | "gray" | "white";
  /** Przycisk pod tekstem zamiast po prawej (02.06: dwa równorzędne bloki). */
  stacked?: boolean;
  className?: string;
}) {
  const bg = { navy: "bg-brand-navy text-white", gray: "bg-bg-muted", white: "bg-white" }[tone];
  const layout = stacked ? "" : "md:flex-row md:items-center md:justify-between";
  return (
    <div
      data-reveal
      className={`flex flex-col gap-6 rounded-2xl px-6 py-7 md:px-8 ${layout} ${bg} ${className}`}
    >
      <div>
        <h2 className={`font-display text-h3 font-extrabold ${tone === "navy" ? "text-white" : "text-brand-navy"}`}>
          <Txt>{title}</Txt>
        </h2>
        <p className="mt-2 text-body">
          <Txt>{text}</Txt>
        </p>
      </div>
      <div className="shrink-0">
        <CtaButton cta={cta} lang={lang} />
      </div>
    </div>
  );
}

/** Sekcja zdjęcie + tekst + przycisk (np. „Ucz się poprzez działanie”). */
export function ImageTextSection({
  image,
  caption,
  title,
  text,
  cta,
  lang,
  imageRight = false,
  muted = true,
}: {
  image: Img;
  caption: string;
  title: string;
  text: string;
  cta?: Cta;
  lang: Locale;
  imageRight?: boolean;
  muted?: boolean;
}) {
  return (
    <section className={`py-section ${muted ? "bg-bg-muted" : "bg-white"}`}>
      <div className="container-site grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Figure
          image={image}
          caption={caption}
          className={imageRight ? "lg:order-2" : ""}
          imgClassName="aspect-[29/15]"
        />
        <div data-reveal>
          <SectionTitle size="md">{title}</SectionTitle>
          <p className="mt-6 text-lead">
            <Txt>{text}</Txt>
          </p>
          {cta && (
            <div className="mt-8">
              <CtaButton cta={cta} lang={lang} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/** Sześć grup docelowych w dwóch rzędach (00.07, 03.05). */
export function GroupsList({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((g, i) => (
        <li key={g.title} className="flex gap-4" data-reveal style={stagger(Math.floor(i / 3))}>
          <span aria-hidden className="mt-3 h-2 w-2 shrink-0 rounded-full bg-brand-navy" />
          <div>
            <h3 className="font-display text-[1.4rem] font-bold">{g.title}</h3>
            <p className="mt-1">
              <Txt>{g.text}</Txt>
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Kroki procesu: karteczki ze strzałkami i podpisami (06.03, 07.03). */
export function NoteSteps({ steps }: { steps: { note: Note; caption: string }[] }) {
  return (
    <ol className={`grid gap-8 sm:grid-cols-2 ${steps.length === 5 ? "lg:grid-cols-5" : "lg:grid-cols-4"}`}>
      {steps.map((s, i) => (
        <li key={s.caption} className="relative flex flex-col items-center text-center" data-reveal style={stagger(i)}>
          <BrandNote note={s.note} index={i} className="w-[min(100%,13rem)]" />
          <p className="mt-6 font-display text-[1.2rem] font-bold">{s.caption}</p>
          {i < steps.length - 1 && (
            <ArrowRight
              aria-hidden
              strokeWidth={3}
              className="absolute -right-6 top-[40%] hidden h-6 w-6 lg:block"
            />
          )}
        </li>
      ))}
    </ol>
  );
}

/** Karty informacyjne z żółtym paskiem (02.03, 03.03). Nie są przyciskami. */
export function InfoCards({ items, cols = 3 }: { items: { title: string; text: string }[]; cols?: 3 | 4 }) {
  return (
    <ul className={`grid gap-6 sm:grid-cols-2 ${cols === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
      {items.map((c, i) => (
        <li key={c.title} className="card p-6" data-reveal style={stagger(i)}>
          <span aria-hidden className="block h-2.5 w-16 bg-brand-yellow" />
          <h3 className="mt-5 font-display text-h3 font-extrabold">{c.title}</h3>
          <p className="mt-3 text-body">
            <Txt>{c.text}</Txt>
          </p>
        </li>
      ))}
    </ul>
  );
}
