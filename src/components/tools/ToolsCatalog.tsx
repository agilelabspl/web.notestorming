"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, ChevronLeft, ChevronRight, Search } from "lucide-react";
import type { ToolsContent } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { toolDetailHref } from "@/lib/paths";
import { noteVariant } from "../ui";
import { ToolCard } from "./ToolCard";

type Sort = "book" | "alpha";

/**
 * Katalog narzędzi (01.02–01.04): wyszukiwarka (odświeżenie po ok. 250 ms),
 * chipy kategorii, sortowanie, licznik, paginacja po 12 kart.
 * Stan w adresie URL (?kategoria=&q=&sort=&strona=), więc powrót z podstrony
 * narzędzia zachowuje filtr i stronę (Dok. 4).
 */
export function ToolsCatalog({
  data,
  lang,
  initialCategory = "",
  syncUrl = true,
}: {
  data: ToolsContent;
  lang: Locale;
  initialCategory?: string;
  syncUrl?: boolean;
}) {
  const { ui, categories, tools } = data;
  const [category, setCategory] = useState(initialCategory);
  const [input, setInput] = useState("");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("book");
  const [page, setPage] = useState(1);
  const top = useRef<HTMLDivElement>(null);
  const ready = useRef(false);

  // Stan z adresu URL po załadowaniu (statyczny HTML ma zawsze stronę 1).
  useEffect(() => {
    if (!syncUrl) {
      ready.current = true;
      return;
    }
    const sp = new URLSearchParams(window.location.search);
    const k = sp.get("kategoria") ?? "";
    /* eslint-disable react-hooks/set-state-in-effect -- jednorazowe odczytanie stanu z URL po hydracji */
    if (categories.some((c) => c.slug === k)) setCategory(k);
    const q = sp.get("q") ?? "";
    setInput(q);
    setQuery(q);
    if (sp.get("sort") === "alpha") setSort("alpha");
    const s = Number(sp.get("strona"));
    if (s > 1) setPage(s);
    /* eslint-enable react-hooks/set-state-in-effect */
    ready.current = true;
  }, [categories, syncUrl]);

  // Wyszukiwanie z opóźnieniem ok. 250 ms, bez przeładowania strony.
  useEffect(() => {
    if (input === query) return;
    const t = setTimeout(() => {
      setQuery(input);
      setPage(1);
    }, 250);
    return () => clearTimeout(t);
  }, [input, query]);

  const catName = useMemo(() => Object.fromEntries(categories.map((c) => [c.slug, c.name])), [categories]);

  const visible = useMemo(() => {
    const q = query.trim().toLocaleLowerCase("pl");
    const list = tools.filter(
      (t) => (!category || t.category === category) && (!q || t.name.toLocaleLowerCase("pl").includes(q)),
    );
    return [...list].sort((a, b) =>
      sort === "alpha" ? a.name.localeCompare(b.name, "pl", { numeric: true }) : a.order - b.order,
    );
  }, [tools, category, query, sort]);

  const perPage = ui.perPage;
  const pages = Math.max(1, Math.ceil(visible.length / perPage));
  const current = Math.min(page, pages);
  const shown = visible.slice((current - 1) * perPage, current * perPage);

  // Zapis stanu w URL (replaceState: bez wpisów w historii przy każdej literze).
  useEffect(() => {
    if (!syncUrl || !ready.current) return;
    const sp = new URLSearchParams();
    if (category) sp.set("kategoria", category);
    if (query) sp.set("q", query);
    if (sort !== "book") sp.set("sort", sort);
    if (current > 1) sp.set("strona", String(current));
    const qs = sp.toString();
    window.history.replaceState(null, "", `${window.location.pathname}${qs ? `?${qs}` : ""}${window.location.hash}`);
  }, [category, query, sort, current, syncUrl]);

  const changeCategory = (slug: string) => {
    setCategory(slug);
    setPage(1);
  };
  const goPage = (n: number) => {
    setPage(n);
    top.current?.scrollIntoView({ block: "start" });
  };
  const clear = () => {
    setCategory(initialCategory);
    setInput("");
    setQuery("");
    setSort("book");
    setPage(1);
  };

  const pageBtn = "flex h-11 min-w-11 items-center justify-center rounded-md border border-[#cfcfcf] bg-white px-3 font-display text-[1.2rem] font-extrabold transition-colors hover:border-brand-navy disabled:opacity-40";

  return (
    <div ref={top} className="scroll-mt-28">
      <div className="flex flex-col gap-4 md:flex-row md:justify-between">
        <label className="relative block w-full md:max-w-[38rem]">
          <span className="sr-only">{ui.searchLabel}</span>
          <Search aria-hidden className="pointer-events-none absolute left-5 top-1/2 h-6 w-6 -translate-y-1/2" strokeWidth={2.5} />
          <input
            type="search"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={ui.searchPlaceholder}
            className="field !min-h-[3.75rem] !pl-14 text-[1.15rem]"
          />
        </label>
        <label className="relative block w-full md:max-w-[21rem]">
          <span className="sr-only">{ui.sortLabel}</span>
          <select
            value={sort}
            onChange={(e) => {
              setSort(e.target.value as Sort);
              setPage(1);
            }}
            className="field !min-h-[3.75rem] appearance-none pr-12 text-[1.15rem]"
          >
            <option value="book">{ui.sortBook}</option>
            <option value="alpha">{ui.sortAlpha}</option>
          </select>
          <ChevronDown aria-hidden className="pointer-events-none absolute right-4 top-1/2 h-6 w-6 -translate-y-1/2" strokeWidth={2.5} />
        </label>
      </div>

      <fieldset className="mt-6">
        <legend className="sr-only">{ui.categoryLabel}</legend>
        <div className="flex flex-wrap gap-2.5">
          <button type="button" className="chip" aria-pressed={!category} onClick={() => changeCategory("")}>
            {ui.all}
          </button>
          {categories.map((c) => (
            <button key={c.slug} type="button" className="chip" aria-pressed={category === c.slug} onClick={() => changeCategory(c.slug)}>
              {c.name}
            </button>
          ))}
        </div>
      </fieldset>

      <p className="mt-8 flex flex-wrap items-center gap-3 text-[1.05rem]" aria-live="polite">
        <span>{ui.count.replace("{total}", String(visible.length))}</span>
        {visible.length > 0 && (
          <>
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-brand-navy" />
            <span>
              {ui.range
                .replace("{from}", String((current - 1) * perPage + 1))
                .replace("{to}", String((current - 1) * perPage + shown.length))}
            </span>
          </>
        )}
      </p>

      {shown.length ? (
        <ul key={`${category}|${query}|${sort}|${current}`} className="panel-in mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {shown.map((t, i) => {
            const v = noteVariant(i);
            return (
              <li key={t.slug}>
                <ToolCard
                  tool={t}
                  href={toolDetailHref(lang, t)}
                  categoryName={catName[t.category] ?? ui.noCategory}
                  cta={ui.cardCta}
                  rotate={v.rotate}
                  fold={v.fold}
                />
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="mt-6 flex flex-col items-start gap-4 rounded-xl border-2 border-dashed border-[#b5b5b5] bg-white p-6">
          <p className="text-body">{ui.empty}</p>
          <button type="button" className="btn btn-primary" onClick={clear}>
            {ui.clear}
          </button>
        </div>
      )}

      {pages > 1 && (
        <nav aria-label={ui.pagination} className="mt-10 flex justify-center">
          <ul className="flex flex-wrap items-center gap-1.5">
            <li>
              <button type="button" className={pageBtn} onClick={() => goPage(current - 1)} disabled={current === 1} aria-label={ui.pagePrev}>
                <ChevronLeft className="h-5 w-5" strokeWidth={3} />
              </button>
            </li>
            {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
              <li key={n}>
                <button
                  type="button"
                  className={`${pageBtn} ${n === current ? "!border-brand-yellow !bg-brand-yellow" : ""}`}
                  onClick={() => goPage(n)}
                  aria-current={n === current ? "page" : undefined}
                  aria-label={ui.pageLabel.replace("{n}", String(n))}
                >
                  {n}
                </button>
              </li>
            ))}
            <li>
              <button type="button" className={pageBtn} onClick={() => goPage(current + 1)} disabled={current === pages} aria-label={ui.pageNext}>
                <ChevronRight className="h-5 w-5" strokeWidth={3} />
              </button>
            </li>
          </ul>
        </nav>
      )}
    </div>
  );
}
