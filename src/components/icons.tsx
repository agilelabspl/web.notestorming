// Mapa nazw ikon z treści (JSON) na komponenty.
// To ZASTĘPNIKI: docelowo karteczki z oryginalnymi ikonami marki (pliki od Darka).
import {
  ArrowDownUp,
  Award,
  BookOpen,
  Boxes,
  Brain,
  Building2,
  CalendarDays,
  ClipboardCheck,
  ClipboardList,
  Fish,
  GraduationCap,
  Grid2x2,
  HeartHandshake,
  LayoutGrid,
  Lightbulb,
  ListChecks,
  Network,
  Presentation,
  RefreshCw,
  Search,
  Shapes,
  Skull,
  StickyNote,
  Table,
  Target,
  TreeDeciduous,
  TrendingDown,
  Trophy,
  Users,
  Workflow,
  Wrench,
  Zap,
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
  brain: Brain,
  wrench: Wrench,
  book: BookOpen,
  award: Award,
  boxes: Boxes,
  calendar: CalendarDays,
  presentation: Presentation,
  checklist: ListChecks,
  podium: Trophy,
  network: Network,
  workflow: Workflow,
  fish: Fish,
  "clipboard-check": ClipboardCheck,
  forces: ArrowDownUp,
  swot: Grid2x2,
  table: Table,
  skull: Skull,
  zap: Zap,
  shapes: Shapes,
  tree: TreeDeciduous,
  stairs: TrendingDown,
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
