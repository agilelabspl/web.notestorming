import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Tool } from "@/lib/content";
import { StickyNote } from "../StickyNote";
import { Txt } from "../Txt";

/**
 * Karta narzędzia (01.03, 02.05): karteczka, kategoria, nazwa, opis, link.
 * Link tylko gdy narzędzie ma podstronę; bez niej karta jest informacyjna,
 * bez martwego przycisku (Dok. 4 G.03).
 */
export function ToolCard({
  tool,
  href,
  categoryName,
  cta,
  rotate = 0,
  fold = "bl",
}: {
  tool: Tool;
  href?: string;
  categoryName: string;
  cta: string;
  rotate?: number;
  fold?: "tl" | "tr" | "bl" | "br";
}) {
  const body = (
    <>
      <div className="flex justify-center pb-6 pt-2">
        <StickyNote
          color={tool.color}
          icon={tool.icon}
          label={tool.name}
          rotate={rotate}
          fold={fold}
          className="w-[min(100%,10.5rem)] transition-[translate] duration-200 group-hover:-translate-y-1"
          labelClassName="font-bold text-[1.05rem]"
        />
      </div>
      <p className="text-[0.95rem] text-neutral-600">
        <Txt>{categoryName}</Txt>
      </p>
      <h3 className="mt-1 font-display text-[1.45rem] font-extrabold leading-tight">{tool.name}</h3>
      <p className="mt-3 flex-1 text-[1.05rem]">
        <Txt>{tool.short}</Txt>
      </p>
      {href && (
        <span className="bar-link mt-5 self-start">
          {cta} <ArrowRight className="h-4 w-4" strokeWidth={3} aria-hidden />
        </span>
      )}
    </>
  );

  return href ? (
    <Link
      href={href}
      className="card card-hover group flex h-full flex-col px-5 pb-5 pt-5 focus-visible:outline-3 focus-visible:outline-brand-navy"
    >
      {body}
    </Link>
  ) : (
    <div className="card flex h-full flex-col px-5 pb-5 pt-5">{body}</div>
  );
}
