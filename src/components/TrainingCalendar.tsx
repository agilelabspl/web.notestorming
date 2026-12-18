"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import type { CalendarEvent, Level, ViewsContent } from "@/lib/content";

type Ui = ViewsContent["kalendarz"]["ui"];
type View = "month" | "list";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Kalendarz szkoleń (04.02–04.03): filtr poziomu (także z ?poziom= z Akademii),
 * miejsce i forma, widok miesiąca lub listy. Pokazuje wyłącznie wydarzenia
 * z danych: gdy ich nie ma, czytelny pusty stan, bez wymyślonych terminów.
 */
export function TrainingCalendar({
  ui,
  levels,
  events,
  title,
  initialYear,
  initialMonth,
}: {
  ui: Ui;
  levels: Level[];
  events: CalendarEvent[];
  title: string;
  /** Miesiąc z chwili budowania strony; po załadowaniu podmieniany na bieżący. */
  initialYear: number;
  initialMonth: number;
}) {
  const [level, setLevel] = useState("");
  const [form, setForm] = useState("");
  const [view, setView] = useState<View>("month");
  const [ym, setYm] = useState({ y: initialYear, m: initialMonth });

  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const p = sp.get("poziom") ?? "";
    const now = new Date();
    /* eslint-disable react-hooks/set-state-in-effect -- jednorazowo po hydracji: filtr z URL, bieżący miesiąc, widok na telefonie */
    if (levels.some((l) => l.slug === p)) setLevel(p);
    setYm({ y: now.getFullYear(), m: now.getMonth() });
    if (window.matchMedia("(max-width: 47.99rem)").matches) setView("list");
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [levels]);

  const changeLevel = (slug: string) => {
    setLevel(slug);
    const url = new URL(window.location.href);
    if (slug) url.searchParams.set("poziom", slug);
    else url.searchParams.delete("poziom");
    window.history.replaceState(null, "", url);
  };

  const filtered = useMemo(
    () =>
      events
        .filter((e) => (!level || e.level === level) && (!form || e.form === form))
        .sort((a, b) => a.date.localeCompare(b.date)),
    [events, level, form],
  );

  const prefix = `${ym.y}-${pad(ym.m + 1)}`;
  const inMonth = filtered.filter((e) => e.date.startsWith(prefix));
  const daysInMonth = new Date(ym.y, ym.m + 1, 0).getDate();
  const offset = (new Date(ym.y, ym.m, 1).getDay() + 6) % 7; // poniedziałek = 0
  const cells = Array.from({ length: Math.ceil((offset + daysInMonth) / 7) * 7 }, (_, i) => {
    const d = i - offset + 1;
    return d >= 1 && d <= daysInMonth ? d : null;
  });
  const shift = (delta: number) =>
    setYm(({ y, m }) => {
      const d = new Date(y, m + delta, 1);
      return { y: d.getFullYear(), m: d.getMonth() };
    });
  const levelName = (slug: string) => levels.find((l) => l.slug === slug)?.name ?? slug;

  return (
    <div>
      <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
        <div>
          <h2 className="font-display text-h3 font-extrabold">{title}</h2>
          <div role="group" aria-label={ui.levelsLabel} className="mt-5 flex flex-wrap gap-2.5">
            <button type="button" className="chip" aria-pressed={!level} onClick={() => changeLevel("")}>
              {ui.allLevels}
            </button>
            {levels.map((l) => (
              <button key={l.slug} type="button" className="chip" aria-pressed={level === l.slug} onClick={() => changeLevel(l.slug)}>
                {l.short}
              </button>
            ))}
          </div>
        </div>
        <label className="relative block w-full md:mt-12 md:max-w-[21rem]">
          <span className="sr-only">{ui.formLabel}</span>
          <select value={form} onChange={(e) => setForm(e.target.value)} className="field appearance-none pr-12">
            {ui.forms.map((f) => (
              <option key={f.value} value={f.value}>
                {f.label}
              </option>
            ))}
          </select>
          <ChevronDown aria-hidden className="pointer-events-none absolute right-4 top-1/2 h-6 w-6 -translate-y-1/2" strokeWidth={2.5} />
        </label>
      </div>

      <div className="card mt-10 p-5 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3 md:gap-14">
            <p className="font-display md:min-w-[11ch] text-[clamp(1.4rem,1rem+1.2vw,2.4rem)] font-extrabold" aria-live="polite">
              {ui.months[ym.m]} {ym.y}
            </p>
            <div className="flex gap-2">
              <button type="button" onClick={() => shift(-1)} aria-label={ui.prevMonth} className="flex h-12 w-12 items-center justify-center rounded-lg bg-bg-muted hover:bg-[#e6e6e6]">
                <ChevronLeft className="h-6 w-6" strokeWidth={3} />
              </button>
              <button type="button" onClick={() => shift(1)} aria-label={ui.nextMonth} className="flex h-12 w-12 items-center justify-center rounded-lg bg-bg-muted hover:bg-[#e6e6e6]">
                <ChevronRight className="h-6 w-6" strokeWidth={3} />
              </button>
            </div>
          </div>
          <div role="group" aria-label={ui.viewLabel} className="flex rounded-lg bg-bg-muted p-0">
            {(["month", "list"] as const).map((vw) => (
              <button
                key={vw}
                type="button"
                aria-pressed={view === vw}
                onClick={() => setView(vw)}
                className={`min-h-12 rounded-lg px-6 font-display font-extrabold transition-colors ${view === vw ? "bg-brand-yellow" : ""}`}
              >
                {vw === "month" ? ui.month : ui.list}
              </button>
            ))}
          </div>
        </div>

        <div key={`${view}-${prefix}-${level}-${form}`} className="panel-in">
          {view === "month" ? (
            <>
              <div className="mt-8 overflow-x-auto">
                <table className="w-full min-w-[36rem] table-fixed border-collapse">
                  <thead>
                    <tr>
                      {ui.weekdays.map((d) => (
                        <th key={d} scope="col" className="pb-6 font-display text-[1.1rem] font-bold">
                          {d}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {Array.from({ length: cells.length / 7 }, (_, r) => (
                      <tr key={r}>
                        {cells.slice(r * 7, r * 7 + 7).map((d, c) => {
                          const date = d ? `${prefix}-${pad(d)}` : "";
                          const dayEvents = d ? inMonth.filter((e) => e.date === date) : [];
                          return (
                            <td
                              key={c}
                              className={`h-[5.5rem] border border-[#e2e2e2] p-2.5 align-top md:h-[6.4rem] ${c >= 5 ? "bg-[#f7f7f7]" : "bg-white"}`}
                            >
                              {d && (
                                <span className={`font-display text-[1.2rem] ${c >= 5 ? "font-normal text-neutral-500" : "font-extrabold"}`}>
                                  {d}
                                </span>
                              )}
                              {dayEvents.map((e) => (
                                <p key={e.title} className="mt-1 rounded bg-brand-yellow px-1.5 py-0.5 text-xs font-bold">
                                  {e.title}
                                </p>
                              ))}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {inMonth.length === 0 && <p className="mt-5">{ui.emptyMonth}</p>}
            </>
          ) : filtered.length ? (
            <ul className="mt-8 divide-y divide-border">
              {filtered.map((e) => (
                <li key={e.date + e.title} className="flex flex-wrap gap-x-6 gap-y-1 py-4">
                  <span className="font-display font-extrabold">{e.date}</span>
                  <span>{e.title}</span>
                  <span>{levelName(e.level)}</span>
                  <span>{e.place}</span>
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-8 flex flex-col items-start gap-4">
              <p>{ui.emptyList}</p>
              {(level || form) && (
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => {
                    changeLevel("");
                    setForm("");
                  }}
                >
                  {ui.clear}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
