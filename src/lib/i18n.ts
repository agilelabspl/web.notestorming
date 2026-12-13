// Struktura językowa wg Dokumentu 2 (rozdz. 11): prefiks /pl/ i /en/.
// Krok 1: aktywna tylko wersja polska. Dodanie "en" = wpis tutaj + treści w content/en.
export const locales = ["pl"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "pl";

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// Indeksowanie wyłączone, dopóki strona jest podglądem (GitHub Pages).
// Włączenie po starcie na notestorming.pl: NEXT_PUBLIC_INDEXABLE=true.
export const indexable = process.env.NEXT_PUBLIC_INDEXABLE === "true";
