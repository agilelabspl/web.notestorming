import { basePath, type Locale } from "./i18n";

/** Adres strony dla next/link (basePath dokleja Next). page "" = strona główna. */
export const pageHref = (lang: Locale, page: string) =>
  page ? `/${lang}/${page}/` : `/${lang}/`;

/** Ścieżka do pliku z public/. Next nie dokleja basePath do src obrazów. */
export const asset = (path: string) => `${basePath}${path}`;

/** Katalog: /pl/narzedzia/, kategoria: /pl/narzedzia/[kategoria]/, narzędzie: .../[narzedzie]/ */
export const toolsHref = (lang: Locale, category?: string, tool?: string) =>
  `/${lang}/narzedzia/${category ? `${category}/` : ""}${tool ? `${tool}/` : ""}`;

/** Adres podstrony narzędzia albo undefined, gdy narzędzie nie ma podstrony (brak pola detail). */
export const toolDetailHref = (
  lang: Locale,
  tool: { slug: string; category: string; detail?: unknown },
) => (tool.detail && tool.category ? toolsHref(lang, tool.category, tool.slug) : undefined);
