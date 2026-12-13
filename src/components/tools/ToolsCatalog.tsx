"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { ToolsContent } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { toolsHref } from "@/lib/paths";
import { ToolCard } from "./ToolCard";

type Sort = "book" | "alpha";

/**
 * Katalog narzędzi: chipy kategorii, wyszukiwarka po nazwie, sortowanie.
 * Filtrowanie po stronie klienta, bez przeładowania (Dok. 2, rozdz. 5).
 * Pełna lista jest w HTML (prerender), więc roboty widzą wszystkie narzędzia.
 */
export function ToolsCatalog({
  data,
  lang,
  initialCategory = "",
}: {
  data: ToolsContent;
  lang: Locale;
  initialCategory?: string;
}) {
  const { ui, categories, tools } = data;
  const [category, setCategory] = useState(initialCategory);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("book");

  const catName = useMemo(
    () => Object.fromEntries(categories.map((c) => [c.slug, c.name])),
    [categories],
  );

  const visible = useMemo(() => {
    const q = query.trim().toLocaleLowerCase("pl");
    const list = tools.filter(
      (t) =>
        (!category || t.category === category) &&
        (!q || t.name.toLocaleLowerCase("pl").includes(q)),
    );
    return [...list].sort((a, b) =>
      sort === "alpha"
        ? a.name.localeCompare(b.name, "pl", { numeric: true })
        : a.order - b.order,
    );
  }, [tools, category, query, sort]);

  const chip = (active: boolean) =>
    `min-h-11 rounded-full border-2 px-4 text-sm font-bold transition-colors ${
      active
        ? "border-brand-navy bg-brand-navy text-white"
        : "border-border bg-white text-brand-navy hover:border-brand-navy"
    }`;

  return (
    <div>
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <fieldset>
          <legend className="mb-3 text-sm font-bold text-neutral-700">{ui.categoryLabel}</legend>
          <div className="flex flex-wrap gap-2">
            <button type="button" className={chip(!category)} aria-pressed={!category} onClick={() => setCategory("")}>
              {ui.all}
            </button>
            {categories.map((c) => (
              <button
                key={c.slug}
                type="button"
                className={chip(category === c.slug)}
                aria-pressed={category === c.slug}
                onClick={() => setCategory(c.slug)}
              >
                {c.name}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="flex flex-col gap-4 sm:flex-row">
          <label className="grid gap-1.5 text-sm font-bold text-neutral-700">
            {ui.searchLabel}
            <span className="relative">
              <Search aria-hidden className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={ui.searchPlaceholder}
                className="min-h-11 w-full rounded-md border border-border bg-white py-2 pl-9 pr-3 font-normal text-black focus:border-brand-yellow focus:outline-none focus:ring-3 focus:ring-brand-yellow/30 sm:w-64"
              />
            </span>
          </label>
          <label className="grid gap-1.5 text-sm font-bold text-neutral-700">
            {ui.sortLabel}
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="min-h-11 rounded-md border border-border bg-white px-3 font-normal text-black focus:border-brand-yellow focus:outline-none focus:ring-3 focus:ring-brand-yellow/30"
            >
              <option value="book">{ui.sortBook}</option>
              <option value="alpha">{ui.sortAlpha}</option>
            </select>
          </label>
        </div>
      </div>

      <p className="mt-8 text-sm text-neutral-600" aria-live="polite">
        {ui.count.replace("{n}", String(visible.length))}
      </p>

      {visible.length ? (
        <ul className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visible.map((t, i) => (
            <li key={t.slug}>
              <ToolCard
                tool={t}
                href={toolsHref(lang, t.category, t.slug)}
                categoryName={catName[t.category] ?? t.category}
                cta={ui.cardCta}
                rotate={[-3, 2, -1, 3][i % 4]}
              />
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-6 rounded-lg border-2 border-dashed border-brand-gray bg-bg-muted p-6">{ui.empty}</p>
      )}
    </div>
  );
}
