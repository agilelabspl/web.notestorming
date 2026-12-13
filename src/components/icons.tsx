// Mapa nazw ikon z treści (JSON) na komponenty. Styl outline wg Dok. 1, rozdz. 6.
import {
  Building2,
  ClipboardList,
  GraduationCap,
  HeartHandshake,
  LayoutGrid,
  Lightbulb,
  RefreshCw,
  Search,
  StickyNote,
  Target,
  Users,
  type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  search: Search,
  lightbulb: Lightbulb,
  grid: LayoutGrid,
  target: Target,
  graduation: GraduationCap,
  heart: HeartHandshake,
  cycle: RefreshCw,
  clipboard: ClipboardList,
  building: Building2,
  users: Users,
  note: StickyNote,
};

export function Icon({
  name,
  className,
  strokeWidth = 2.25,
}: {
  name: string;
  className?: string;
  strokeWidth?: number;
}) {
  const C = icons[name] ?? StickyNote;
  return <C className={className} strokeWidth={strokeWidth} aria-hidden />;
}
