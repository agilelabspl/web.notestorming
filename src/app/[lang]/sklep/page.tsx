import { notFound } from "next/navigation";
import { Photo } from "@/components/Photo";
import { ShopFilter } from "@/components/ShopFilter";
import { BarLink, BrandNote, CtaBand, CtaButton, Decor, ImageTextSection, PageHero, PlaceholderBox, SectionTitle, stagger } from "@/components/ui";
import { getCommon, getSite, getViews } from "@/lib/content";
import { hasLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/meta";
import { pageHref } from "@/lib/paths";

export const generateMetadata = ({ params }: PageProps<"/[lang]/sklep">) => pageMetadata(params, "sklep");

/**
 * Sklep wg makiety 05 (05.01–05.06): katalog materiałów bez koszyka i płatności.
 * Cena, koszyk i zakup dopiero po uzgodnieniu sprzedaży i praw (Dok. 4).
 */
export default async function ShopPage({ params }: PageProps<"/[lang]/sklep">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const v = getViews(lang).sklep;
  const { book } = getCommon(lang);
  const site = getSite(lang);

  const bookCard = (
    <article className="card grid items-center gap-8 p-6 md:grid-cols-[1fr_1fr] md:gap-14 md:p-10">
      <PlaceholderBox label={book.cover} className="aspect-[46/33] w-full shadow-[var(--shadow-note)]" />
      <div>
        <p className="text-[1.1rem]">{v.bookKind}</p>
        <h2 className="mt-2 font-display text-[clamp(1.6rem,1.1rem+1.6vw,2.6rem)] font-extrabold leading-tight">{book.title}</h2>
        <p className="title-bar mt-6 text-lead">{book.subtitle}</p>
        <p className="mt-6 text-lead">{book.byline}</p>
        <p className="text-lead">{v.bookText}</p>
        <div className="mt-8">
          <CtaButton cta={book.publisherCta} lang={lang} size="lg" />
        </div>
      </div>
    </article>
  );

  const trainingCard = (
    <article className="card p-6 md:p-10">
      <p className="text-[1.1rem]">{v.training.kind}</p>
      <h2 className="mt-2 font-display text-h3 font-extrabold">{v.training.title}</h2>
      <p className="mt-3 text-lead">{v.training.text}</p>
      <div className="mt-6">
        <CtaButton cta={v.training.cta} lang={lang} />
      </div>
    </article>
  );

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
            <BrandNote note={v.hero.note} index={1} labelClassName="text-[1.9rem]" />
          </div>
        }
      />

      <section className="bg-bg-muted py-section">
        <div className="container-site">
          <ShopFilter
            filters={v.filters}
            label={v.filtersLabel}
            items={[
              { kind: "ksiazki", node: bookCard },
              { kind: "szkolenia", node: trainingCard },
            ]}
          />
        </div>
      </section>

      {/* 05.04 Rozwijaj swój warsztat: dwie karty wejściowe */}
      <section className="bg-white py-section">
        <div className="container-site">
          <SectionTitle className="mb-6">{v.workshopTitle}</SectionTitle>
          <ul className="grid gap-6 md:grid-cols-2">
            {v.workshop.map((w, i) => (
              <li key={w.title} data-reveal style={stagger(i)} className="card card-hover overflow-hidden">
                {w.image ? (
                  <Photo base={w.image.src} widths={[800, 1200]} sizes="(min-width: 768px) 45vw, 100vw" alt={w.image.alt} className="aspect-[10/3] w-full object-cover" />
                ) : (
                  <div className="flex aspect-[10/3] items-center gap-4 px-6 pt-4">
                    {w.notes?.map((n, k) => (
                      <BrandNote key={n.label} note={n} index={k + 1} className="w-[28%]" labelClassName="text-[clamp(0.8rem,0.5rem+0.8vw,1.3rem)]" />
                    ))}
                  </div>
                )}
                <div className="px-6 pb-6 pt-5">
                  <h3 className="font-display text-h3 font-extrabold">{w.title}</h3>
                  <p className="mt-2 text-[1.1rem]">{w.text}</p>
                  <div className="mt-5">
                    <BarLink cta={w.cta} lang={lang} />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ImageTextSection lang={lang} caption={site.photoCaption} imageRight {...v.practice} />

      <section className="bg-white py-12">
        <div className="container-site">
          <CtaBand tone="gray" title={v.contact.title} text={v.contact.text} cta={v.contact.cta} lang={lang} />
        </div>
      </section>
    </>
  );
}

