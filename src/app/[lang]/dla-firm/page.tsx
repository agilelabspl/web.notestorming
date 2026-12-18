import { notFound } from "next/navigation";
import { BusinessForm } from "@/components/BusinessForm";
import { BrandNote, Decor, Figure, ImageTextSection, NoteSteps, PageHero, SectionTitle, stagger } from "@/components/ui";
import { getSite, getViews } from "@/lib/content";
import { hasLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/meta";
import { pageHref } from "@/lib/paths";

export const generateMetadata = ({ params }: PageProps<"/[lang]/dla-firm">) => pageMetadata(params, "dla-firm");

/** Dla firm wg makiety 07 (07.01–07.05). */
export default async function BusinessPage({ params }: PageProps<"/[lang]/dla-firm">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const v = getViews(lang).dlaFirm;
  const site = getSite(lang);

  return (
    <>
      <PageHero
        lang={lang}
        crumbs={[{ label: site.breadcrumbHome, href: pageHref(lang, "") }, { label: "Dla firm" }]}
        title={v.hero.title}
        lead={v.hero.lead}
        cta={v.hero.cta}
        aside={
          <div className="relative">
            <Decor />
            <Figure image={v.hero.image} caption={site.photoCaption} imgClassName="aspect-[59/42]" priority />
          </div>
        }
      />

      {/* 07.02 Jak możemy współpracować? Karty informacyjne */}
      <section className="bg-bg-muted py-section">
        <div className="container-site">
          <SectionTitle center className="mb-10">
            {v.formsTitle}
          </SectionTitle>
          <ul className="grid gap-6 md:grid-cols-3">
            {v.forms.map((c, i) => (
              <li key={c.title} className="card px-6 pb-8 pt-7" data-reveal style={stagger(i)}>
                <BrandNote note={c.note} index={i} className="mx-auto w-[min(70%,13rem)]" />
                <h3 className="mt-8 font-display text-h3 font-extrabold">{c.title}</h3>
                <p className="mt-3 text-body">{c.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 07.03 Jak przebiega współpraca? */}
      <section className="bg-white py-section">
        <div className="container-site">
          <SectionTitle className="mb-10">{v.processTitle}</SectionTitle>
          <NoteSteps steps={v.process} />
        </div>
      </section>

      {/* 07.04 Pracujemy na realnych wyzwaniach */}
      <ImageTextSection lang={lang} caption={site.photoCaption} {...v.real} />

      {/* 07.05 Formularz (zaślepka, niepodłączony) */}
      <section id="formularz" className="scroll-mt-28 bg-white py-section">
        <div className="container-site">
          <SectionTitle>{v.form.title}</SectionTitle>
          <p className="mb-8 mt-6 text-lead">{v.form.text}</p>
          <BusinessForm f={v.form} />
        </div>
      </section>
    </>
  );
}
