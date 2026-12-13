import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AcademyPath } from "@/components/AcademyPath";
import { PageHeader } from "@/components/PageHeader";
import { RelatedLinks } from "@/components/RelatedLinks";
import { Txt } from "@/components/Txt";
import { getAcademy, getPage, getPages, getSite, type PageBlock } from "@/lib/content";
import { hasLocale, locales, type Locale } from "@/lib/i18n";
import { pageHref } from "@/lib/paths";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) =>
    getPages(lang)
      .filter((p) => !p.custom)
      .map((p) => ({ lang, slug: p.slug })),
  );
}

export async function generateMetadata({ params }: PageProps<"/[lang]/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) return {};
  const page = getPage(lang, slug);
  if (!page) return {};
  return {
    title: `${page.breadcrumb ?? page.title} | Notestorming®`,
    description: page.meta.description,
  };
}

function BlockHeading({ children }: { children?: string }) {
  return children ? <h2 className="mb-6 text-h2 font-black text-brand-navy">{children}</h2> : null;
}

function Block({ block, lang }: { block: PageBlock; lang: Locale }) {
  switch (block.type) {
    case "text":
      return (
        <section>
          <BlockHeading>{block.heading}</BlockHeading>
          <div className="max-w-3xl space-y-4 text-body">
            {block.paragraphs.map((p, i) => (
              <p key={i}>
                <Txt>{p}</Txt>
              </p>
            ))}
          </div>
        </section>
      );
    case "list":
      return (
        <section>
          <BlockHeading>{block.heading}</BlockHeading>
          <ul className="max-w-3xl space-y-2 text-body">
            {block.items.map((item) => (
              <li key={item} className="flex gap-3">
                <span aria-hidden className="mt-2.5 h-2.5 w-2.5 shrink-0 rotate-6 bg-brand-yellow" />
                <span>
                  <Txt>{item}</Txt>
                </span>
              </li>
            ))}
          </ul>
        </section>
      );
    case "cards":
      return (
        <section>
          <BlockHeading>{block.heading}</BlockHeading>
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {block.items.map((c) => (
              <li key={c.title} className="card border-t-4 border-t-brand-yellow p-7">
                <h3 className="text-lg font-black text-brand-navy">{c.title}</h3>
                <p className="mt-2 text-neutral-700">
                  <Txt>{c.text}</Txt>
                </p>
              </li>
            ))}
          </ul>
        </section>
      );
    case "faq":
      return (
        <section className="max-w-3xl">
          <BlockHeading>{block.heading}</BlockHeading>
          <div className="divide-y divide-border rounded-lg border border-border">
            {block.items.map((item) => (
              <details key={item.q} className="faq group px-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-bold text-brand-navy">
                  {item.q}
                  <span aria-hidden className="text-xl transition-transform duration-300 group-open:rotate-180">
                    ⌄
                  </span>
                </summary>
                <p className="pb-5 text-neutral-800">
                  <Txt>{item.a}</Txt>
                </p>
              </details>
            ))}
          </div>
        </section>
      );
    case "placeholder":
      return (
        <section>
          <BlockHeading>{block.heading}</BlockHeading>
          <div className="max-w-3xl rounded-lg border-2 border-dashed border-brand-gray bg-bg-muted p-6 text-body">
            <Txt>{block.text}</Txt>
          </div>
        </section>
      );
    case "academy":
      return (
        <section className="py-4">
          <AcademyPath academy={getAcademy(lang)} lang={lang} showLinks={false} />
        </section>
      );
  }
}

export default async function SubPage({ params }: PageProps<"/[lang]/[slug]">) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();
  const page = getPage(lang, slug);
  if (!page || page.custom) notFound();
  const site = getSite(lang);

  return (
    <>
      <PageHeader
        crumbs={[
          { label: site.breadcrumbHome, href: pageHref(lang, "") },
          { label: page.breadcrumb ?? page.title },
        ]}
        title={page.title}
        lead={page.lead}
      />

      {page.blocks.length > 0 && (
        <div className="container-site space-y-16 py-section">
          {page.blocks.map((b, i) => (
            <Block key={i} block={b} lang={lang} />
          ))}
        </div>
      )}

      <RelatedLinks
        links={page.related.map((r) => ({ label: r.label, href: pageHref(lang, r.page) }))}
      />
    </>
  );
}
