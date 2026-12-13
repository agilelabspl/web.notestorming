import Link from "next/link";
import type { AcademyContent } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { pageHref } from "@/lib/paths";
import { StickyNote } from "./StickyNote";

/** Ścieżka 4 poziomów Akademii (stepper). Używana na stronie głównej i w /akademia/. */
export function AcademyPath({
  academy,
  lang,
  dark = false,
  showLinks = true,
}: {
  academy: AcademyContent;
  lang: Locale;
  dark?: boolean;
  showLinks?: boolean;
}) {
  return (
    <ol className="relative grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
      {/* linia łącząca kroki (desktop) */}
      <span
        aria-hidden
        className={`absolute left-[12%] right-[12%] top-[52px] hidden h-[3px] lg:block ${
          dark ? "bg-white/25" : "bg-brand-gray/60"
        }`}
      />
      {academy.levels.map((lvl, i) => (
        <li key={lvl.name} className="relative flex flex-col items-center text-center">
          <StickyNote
            color={lvl.color}
            label={String(i + 1)}
            rotate={[-3, 2, -2, 3][i]}
            fold={(["br", "tr", "bl", "br"] as const)[i]}
            className="h-[104px] w-[104px] shrink-0"
            labelClassName="text-5xl font-bold"
          />
          <h3 className={`mt-6 text-h3 font-black ${dark ? "text-white" : "text-brand-navy"}`}>
            {lvl.name}
          </h3>
          {lvl.status && (
            <span className="mt-2 rounded-full bg-brand-yellow px-3 py-0.5 text-xs font-bold uppercase text-black">
              {lvl.status}
            </span>
          )}
          <p className={`mt-3 max-w-64 ${dark ? "text-white/85" : "text-neutral-700"}`}>{lvl.text}</p>
          {showLinks && (
            <Link
              href={pageHref(lang, "akademia")}
              className={`mt-4 font-bold underline decoration-brand-yellow decoration-3 underline-offset-4 ${
                dark ? "text-white" : "text-brand-navy"
              }`}
            >
              {academy.levelLink} <span className="sr-only">{lvl.name}</span>
            </Link>
          )}
        </li>
      ))}
    </ol>
  );
}
