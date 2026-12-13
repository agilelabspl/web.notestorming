import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Tool } from "@/lib/content";
import { StickyNote } from "../StickyNote";
import { Txt } from "../Txt";

/**
 * Karta narzędzia (Dok. 1, rozdz. 11; Dok. 2, rozdz. 5): karteczka z ikoną,
 * nazwa, kategoria. Opis 1 zdanie: na desktopie po najechaniu, na dotyku zawsze.
 */
export function ToolCard({
  tool,
  href,
  categoryName,
  cta,
  rotate = 0,
}: {
  tool: Tool;
  href: string;
  categoryName: string;
  cta: string;
  rotate?: number;
}) {
  return (
    <Link href={href} className="card group flex h-full flex-col p-6 focus-visible:outline-3 focus-visible:outline-brand-navy">
      <div className="flex items-start gap-5">
        <StickyNote
          color={tool.color}
          icon={tool.icon}
          rotate={rotate}
          className="w-20 shrink-0 transition-[rotate] duration-300 group-hover:rotate-2"
        />
        <div className="min-w-0">
          <span className="inline-block rounded-full bg-bg-muted px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide text-neutral-700">
            {categoryName}
          </span>
          <h3 className="mt-2 text-lg font-black leading-snug text-brand-navy">{tool.name}</h3>
        </div>
      </div>
      <p className="mt-4 flex-1 text-sm text-neutral-700 transition-opacity duration-300 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-visible:opacity-100">
        <Txt>{tool.short}</Txt>
      </p>
      <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-brand-navy">
        {cta} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
