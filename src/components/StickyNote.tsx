import type { NoteColor } from "@/lib/content";
import { Icon } from "./icons";

const colorClass: Record<NoteColor, string> = {
  yellow: "note-yellow",
  navy: "note-navy",
  gray: "note-gray",
  black: "note-black",
};

type Fold = "tl" | "tr" | "bl" | "br";

/** Karteczka marki: kwadrat, zagięcie w jednym rogu, cień, lekki obrót (Dok. 1, rozdz. 5). */
export function StickyNote({
  color,
  label,
  icon,
  rotate = 0,
  fold = "br",
  className = "",
  size = "md",
  labelClassName = "text-note",
}: {
  color: NoteColor;
  label?: string;
  icon?: string;
  rotate?: number;
  fold?: Fold;
  className?: string;
  size?: "sm" | "md";
  labelClassName?: string;
}) {
  return (
    <div
      className={`note ${colorClass[color]} note-fold-${fold} ${className}`}
      style={{ rotate: `${rotate}deg` }}
    >
      <div className="flex w-[76%] flex-col items-center justify-center gap-1.5">
        {icon && (
          <Icon
            name={icon}
            className={size === "sm" ? "w-[46%] h-auto" : "w-[50%] h-auto"}
          />
        )}
        {label && (
          <span className={`font-hand uppercase leading-tight ${labelClassName}`}>
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
