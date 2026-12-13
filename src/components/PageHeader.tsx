import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";
import { Txt } from "./Txt";

/** Nagłówek podstrony: okruszki, H1, lead. Wspólny dla wszystkich podstron. */
export function PageHeader({
  crumbs,
  title,
  lead,
  aside,
}: {
  crumbs: Crumb[];
  title: string;
  lead?: string;
  aside?: ReactNode;
}) {
  return (
    <header className="relative overflow-hidden bg-gradient-to-b from-white to-[#f8f8f8] pb-14 pt-10 md:pb-20 md:pt-14">
      {/* mini karteczki dekoracyjne (Dok. 1, rozdz. 8), ukryte na mobile */}
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden md:block">
        <span className="absolute right-[12%] top-10 h-4 w-4 rotate-12 bg-brand-yellow opacity-60" />
        <span className="absolute right-[20%] top-28 h-3 w-3 -rotate-6 bg-brand-navy opacity-40" />
        <span className="absolute right-[8%] top-40 h-5 w-5 rotate-3 bg-brand-gray opacity-50" />
      </div>
      <div className="container-site relative flex flex-col gap-10 md:flex-row md:items-center md:justify-between">
        <div>
          <Breadcrumbs items={crumbs} />
          <h1 className="mt-6 max-w-4xl text-h1 font-black text-brand-navy">{title}</h1>
          {lead && (
            <p className="mt-6 max-w-3xl text-body text-neutral-800 md:text-xl">
              <Txt>{lead}</Txt>
            </p>
          )}
        </div>
        {aside}
      </div>
    </header>
  );
}
