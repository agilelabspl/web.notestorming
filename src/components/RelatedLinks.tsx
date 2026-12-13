import Link from "next/link";
import { ArrowRight } from "lucide-react";

/** Blok linków wewnętrznych na dole podstrony (Dok. 3, rozdz. 9). */
export function RelatedLinks({
  heading = "Zobacz także",
  links,
}: {
  heading?: string;
  links: { label: string; href: string }[];
}) {
  if (!links.length) return null;
  return (
    <aside className="bg-bg-muted py-14">
      <div className="container-site">
        <h2 className="text-h3 font-black text-brand-navy">{heading}</h2>
        <ul className="mt-6 flex flex-wrap gap-3">
          {links.map((r) => (
            <li key={r.href + r.label}>
              <Link href={r.href} className="btn btn-outline gap-2 !normal-case !font-bold">
                {r.label} <ArrowRight className="h-4 w-4" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
