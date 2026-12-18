"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import type { Tool } from "@/lib/content";
import { StickyNote } from "../StickyNote";
import { Txt } from "../Txt";

export type CarouselSlide = { tool: Tool; href: string; cta: string };

/**
 * Karuzela narzędzi (00.03): jeden slajd, strzałki, kropki i gest swipe.
 * Bez automatycznego przewijania (Dok. 4). Pionowe przewijanie strony nie jest blokowane.
 */
export function ToolsCarousel({
  slides,
  labels,
}: {
  slides: CarouselSlide[];
  labels: { prev: string; next: string; slide: string; region: string };
}) {
  const [index, setIndex] = useState(0);
  const startX = useRef<number | null>(null);
  const go = (i: number) => setIndex((i + slides.length) % slides.length);

  const arrow =
    "absolute top-1/2 z-10 hidden h-16 w-16 -translate-y-1/2 items-center justify-center rounded-full bg-brand-navy text-white shadow-[var(--shadow-hover)] transition-transform hover:scale-105 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-brand-navy md:flex";

  return (
    <div role="region" aria-roledescription="karuzela" aria-label={labels.region}>
      <div className="relative md:px-24">
        <button type="button" className={`${arrow} left-0`} onClick={() => go(index - 1)} aria-label={labels.prev}>
          <ChevronLeft className="h-8 w-8" strokeWidth={3} />
        </button>

        <div
          className="overflow-hidden rounded-2xl"
          style={{ touchAction: "pan-y" }}
          onPointerDown={(e) => (startX.current = e.clientX)}
          onPointerUp={(e) => {
            if (startX.current === null) return;
            const dx = e.clientX - startX.current;
            if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
            startX.current = null;
          }}
        >
          <ul
            className="flex transition-transform duration-350 ease-out"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {slides.map((s, i) => (
              <li
                key={s.tool.slug}
                className="w-full shrink-0"
                role="group"
                aria-roledescription="slajd"
                aria-label={labels.slide.replace("{n}", String(i + 1)).replace("{total}", String(slides.length))}
                aria-hidden={i !== index}
                inert={i !== index}
              >
                <div className="card grid items-center gap-8 p-6 md:grid-cols-[minmax(0,17rem)_1fr] md:gap-14 md:p-10">
                  <StickyNote
                    color={s.tool.color}
                    icon={s.tool.icon}
                    label={s.tool.name}
                    rotate={-5}
                    fold="bl"
                    className="mx-auto w-[min(100%,15rem)]"
                    labelClassName="font-bold text-[1.25rem]"
                  />
                  <div>
                    <h3 className="font-display text-h2 font-extrabold">{s.tool.name}</h3>
                    <p className="mt-4 text-lead">
                      <Txt>{s.tool.description ?? s.tool.short}</Txt>
                    </p>
                    <Link href={s.href} className="btn btn-primary btn-lg mt-8">
                      {s.cta} <ArrowRight className="h-4 w-4" strokeWidth={3} aria-hidden />
                    </Link>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <button type="button" className={`${arrow} right-0`} onClick={() => go(index + 1)} aria-label={labels.next}>
          <ChevronRight className="h-8 w-8" strokeWidth={3} />
        </button>
      </div>

      <div className="mt-5 flex items-center justify-center gap-1">
        <button type="button" onClick={() => go(index - 1)} aria-label={labels.prev} className="flex h-11 w-11 items-center justify-center md:hidden">
          <ChevronLeft className="h-6 w-6" strokeWidth={3} />
        </button>
        {slides.map((s, i) => (
          <button
            key={s.tool.slug}
            type="button"
            onClick={() => go(i)}
            aria-label={labels.slide.replace("{n}", String(i + 1)).replace("{total}", String(slides.length))}
            aria-current={i === index}
            className="flex h-11 w-7 items-center justify-center"
          >
            <span className={`h-[18px] w-[18px] rounded-full transition-colors ${i === index ? "bg-brand-yellow" : "bg-[#c4c4c4]"}`} />
          </button>
        ))}
        <button type="button" onClick={() => go(index + 1)} aria-label={labels.next} className="flex h-11 w-11 items-center justify-center md:hidden">
          <ChevronRight className="h-6 w-6" strokeWidth={3} />
        </button>
      </div>
    </div>
  );
}
