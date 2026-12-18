import Link from "next/link";

export type Crumb = { label: string; href?: string };

/** Okruszki (Dok. 2, rozdz. 2). Dane strukturalne BreadcrumbList dołożymy z domeną. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Ścieżka nawigacji" className="text-[1.05rem] text-brand-navy">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((c, i) => (
          <li key={i} className="flex items-center gap-1.5">
            {i > 0 && <span aria-hidden>›</span>}
            {c.href ? (
              <Link href={c.href} className="underline decoration-transparent decoration-2 underline-offset-4 transition-colors hover:decoration-brand-yellow">
                {c.label}
              </Link>
            ) : (
              <span aria-current="page" className="">
                {c.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
