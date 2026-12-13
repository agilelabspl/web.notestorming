import Link from "next/link";

export type Crumb = { label: string; href?: string };

/** Okruszki (Dok. 2, rozdz. 2). Dane strukturalne BreadcrumbList dołożymy z domeną. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Ścieżka nawigacji" className="text-sm text-neutral-600">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((c, i) => (
          <li key={i} className="flex items-center gap-1.5">
            {i > 0 && <span aria-hidden>›</span>}
            {c.href ? (
              <Link href={c.href} className="text-link">
                {c.label}
              </Link>
            ) : (
              <span aria-current="page" className="font-bold text-black">
                {c.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
