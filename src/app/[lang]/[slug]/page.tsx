import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { AcademyPath } from "@/components/AcademyPath";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Txt } from "@/components/Txt";
import { getAcademy, getPage, getPages, getSite, type PageBlock } from "@/lib/content";
import { hasLocale, locales, type Locale } from "@/lib/i18n";
import { pageHref } from "@/lib/paths";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => getPages(lang).map((p) => ({ lang, slug: p.slug })));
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
  if (!page) notFound();
  const site = getSite(lang);

  return (
    <>
      <header className="relative overflow-hidden bg-gradient-to-b from-white to-[#f8f8f8] pb-14 pt-10 md:pb-20 md:pt-14">
        {/* mini karteczki dekoracyjne (Dok. 1, rozdz. 8), ukryte na mobile */}
        <div aria-hidden className="pointer-events-none absolute inset-0 hidden md:block">
          <span className="absolute right-[12%] top-10 h-4 w-4 rotate-12 bg-brand-yellow opacity-60" />
          <span className="absolute right-[20%] top-28 h-3 w-3 -rotate-6 bg-brand-navy opacity-40" />
          <span className="absolute right-[8%] top-40 h-5 w-5 rotate-3 bg-brand-gray opacity-50" />
        </div>
        <div className="container-site relative">
          <Breadcrumbs
            items={[
              { label: site.breadcrumbHome, href: pageHref(lang, "") },
              { label: page.breadcrumb ?? page.title },
            ]}
          />
          <h1 className="mt-6 max-w-4xl text-h1 font-black text-brand-navy">{page.title}</h1>
          <p className="mt-6 max-w-3xl text-body text-neutral-800 md:text-xl">
            <Txt>{page.lead}</Txt>
          </p>
        </div>
      </header>

      {page.blocks.length > 0 && (
        <div className="container-site space-y-16 py-section">
          {page.blocks.map((b, i) => (
            <Block key={i} block={b} lang={lang} />
          ))}
        </div>
      )}

      {page.related.length > 0 && (
        <aside className="bg-bg-muted py-14">
          <div className="container-site">
            <h2 className="text-h3 font-black text-brand-navy">Zobacz także</h2>
            <ul className="mt-6 flex flex-wrap gap-3">
              {page.related.map((r) => (
                <li key={r.page + r.label}>
                  <Link href={pageHref(lang, r.page)} className="btn btn-outline gap-2 !normal-case !font-bold">
                    {r.label} <ArrowRight className="h-4 w-4" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      )}
    </>
  );
}
