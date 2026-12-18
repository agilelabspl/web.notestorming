import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";
import { Txt } from "./Txt";

/** Nagłówek podstrony ogólnej: okruszki, H1 z żółtą belką, lead (styl makiet). */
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
    <header className="relative overflow-hidden bg-white pb-12 pt-8 md:pb-16 md:pt-10">
      <div className="container-site relative flex flex-col gap-10 md:flex-row md:items-center md:justify-between">
        <div>
          <Breadcrumbs items={crumbs} />
          <h1 className="title-bar mt-6 max-w-4xl text-h1 font-extrabold text-brand-navy">{title}</h1>
          {lead && (
            <p className="mt-6 max-w-3xl text-lead">
              <Txt>{lead}</Txt>
            </p>
          )}
        </div>
        {aside}
      </div>
    </header>
  );
}
