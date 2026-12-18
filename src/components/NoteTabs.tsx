"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { ArrowRight } from "lucide-react";
import type { NoteTab } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { BrandNote, CtaButton, stagger } from "./ui";
import { Txt } from "./Txt";

/**
 * Przełącznik treści z karteczkami: 00.02 (korzyści), 03.02 (poziomy), 06.02 (mechanizmy).
 * Dok. 4: klik lub Enter zmienia aktywny panel, podkreślenie przesuwa się,
 * panel przenika, wysokość stabilna. Strzałki klawiatury zmieniają kartę.
 */
export function NoteTabs({
  items,
  lang,
  idBase,
  label,
  captions,
  panelNote = false,
  nextLabel,
  panelClassName = "bg-white",
}: {
  items: NoteTab[];
  lang: Locale;
  idBase: string;
  label: string;
  /** Podpisy pod karteczkami (np. „Notestorming Adept”). */
  captions?: string[];
  /** Mała karteczka aktywnej pozycji po lewej stronie panelu (06.02). */
  panelNote?: boolean;
  /** Zamiast CTA przycisk przechodzący do kolejnej pozycji (06.02). */
  nextLabel?: string;
  panelClassName?: string;
}) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const item = items[active];

  const select = (i: number, focus = false) => {
    const n = (i + items.length) % items.length;
    setActive(n);
    if (focus) tabs.current[n]?.focus();
  };

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") select(active + 1, true);
    else if (e.key === "ArrowLeft") select(active - 1, true);
    else return;
    e.preventDefault();
  };

  return (
    <div>
      <div role="tablist" aria-label={label} className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4 md:gap-x-10" onKeyDown={onKey}>
        {items.map((t, i) => {
          const selected = i === active;
          return (
            <button
              key={t.note.label}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${idBase}-tab-${i}`}
              aria-selected={selected}
              aria-controls={`${idBase}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => select(i)}
              className="group flex flex-col items-center rounded-lg pt-2 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-brand-navy"
              data-reveal
              style={stagger(i)}
            >
              <BrandNote
                note={t.note}
                index={i}
                className="w-[min(100%,14.5rem)] group-hover:-translate-y-1 group-hover:shadow-[var(--shadow-hover)]"
              />
              {captions && (
                <span className={`mt-5 font-display text-[1.15rem] ${selected ? "font-extrabold" : "font-bold"}`}>
                  {captions[i]}
                </span>
              )}
              <span
                aria-hidden
                className={`mt-4 h-2.5 w-[min(70%,13rem)] bg-brand-yellow transition-transform duration-250 ${
                  selected ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </button>
          );
        })}
      </div>

      <div
        id={`${idBase}-panel`}
        role="tabpanel"
        aria-labelledby={`${idBase}-tab-${active}`}
        className={`mt-6 flex min-h-36 flex-col gap-6 rounded-2xl px-6 py-7 md:flex-row md:items-center md:justify-between md:px-9 ${panelClassName}`}
      >
        <div key={active} className="panel-in flex items-center gap-6">
          {panelNote && (
            <BrandNote
              note={item.note}
              index={0}
              className="hidden w-28 shrink-0 sm:grid"
              labelClassName="text-[0.95rem]"
            />
          )}
          <div>
            <h3 className="font-display text-h3 font-extrabold">
              <Txt>{item.title}</Txt>
            </h3>
            <p className="mt-2 text-body">
              <Txt>{item.text}</Txt>
            </p>
          </div>
        </div>
        <div className="shrink-0">
          {nextLabel ? (
            <button type="button" className="btn btn-primary" onClick={() => select(active + 1)}>
              {nextLabel} <ArrowRight className="h-4 w-4" strokeWidth={3} aria-hidden />
            </button>
          ) : (
            item.cta && <CtaButton cta={item.cta} lang={lang} />
          )}
        </div>
      </div>
    </div>
  );
}
