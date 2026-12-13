@AGENTS.md

# web.notestorming: zasady projektu

Strona notestorming.pl dla dr Dariusza Górasa (Maestrium). Krok 1: sam front, statyczny eksport na GitHub Pages. Krok 2 (później): Payload CMS i hosting z Node.js.

1. Repo: github.com/agilelabspl/web.notestorming (publiczne). Push do `main` jest zatwierdzony przez Pawła.
2. Podgląd: https://agilelabspl.github.io/web.notestorming/pl/
3. Materiały klienta (Dokumenty 0–3, logo, zdjęcia AI, makiety): `ZLECENIA/Notestorming - budowa strony www/`
4. Notatka z decyzjami i wyceną: `ZLECENIA/Notestorming - budowa strony www/NOTATKA_analiza_i_decyzja.md`

## Zasady treści (bezwzględne)

1. **Bez myślników** (—, –, -) w tekstach na stronie. Zamiast nich kropka, dwukropek, przecinek. Zakresy słownie („od 2 do 4 dni”). Wyjątek: nazwy własne (T-Mobile).
2. **Nic nie zmyślamy**: nazw narzędzi, liczb, opinii, logotypów klientów, terminów. Brakujące dane w nawiasach kwadratowych, np. `[UZUPEŁNIJ]`. Komponent `Txt` podświetla je na żółto (`mark.todo`).
3. Zdjęcia AI tylko jako ilustracje nastroju, nigdy jako opinie ani social proof.
4. Tylko wersja polska. Struktura `/pl/` zostaje, żeby dodać `/en/` jednym wpisem w `src/lib/i18n.ts`.

## Gdzie co jest

1. Treści: `src/content/pl/*.json` (site, home, academy, pages, tools). Komponenty czytają je wyłącznie przez `src/lib/content.ts`. To warstwa do podmiany na Payload w kroku 2.
2. Narzędzia: `src/content/pl/tools.json` ma dane zastępcze („Narzędzie 1…50”, „Kategoria 1…5”). Gdy Darek przyśle listę, podmienia się tylko ten plik; katalog, strony kategorii i 50 podstron generują się same.
3. Podstrony ogólne: `src/app/[lang]/[slug]/page.tsx` renderuje bloki z `pages.json`. Strona z `"custom": true` ma własną trasę (np. `narzedzia/`).
4. Style marki: `src/app/globals.css` (kolory, `.note`, `.btn`, `.card`, `.container-site`).
5. Ścieżki: zawsze przez `pageHref`, `toolsHref`, `asset` z `src/lib/paths.ts`.

## Pułapki techniczne

1. `basePath` z `NEXT_PUBLIC_BASE_PATH` (na Pages `/web.notestorming`, lokalnie pusty). `next/image` nie dokleja basePath, więc obrazy przez `asset()` i komponent `Photo`.
2. Statyczny eksport: bez `redirects`/`headers`, bez `cacheComponents`. Przekierowanie `/` na `/pl/` przez meta refresh w `src/app/(root)/`.
3. Indeksowanie wyłączone (noindex, nofollow), dopóki `NEXT_PUBLIC_INDEXABLE` nie jest `true`. Włączyć dopiero na notestorming.pl.
4. Menu mobilne musi być poza `<header>` (backdrop-blur tworzy containing block dla `fixed`) i w kontenerze `overflow-hidden`, inaczej poszerza stronę.
5. Karteczka `.note`: padding 0, wnętrze `w-[76%]`. Procentowy padding liczy się od rodzica i zgniata ikony.
6. Typy `PageProps<"/trasa">` generują się przy buildzie. Po dodaniu trasy najpierw `npm run build`, potem `tsc`.

## Praca i publikacja

1. Lokalnie: `npm run dev`, potem http://localhost:3000/pl/
2. Przed pushem: `npx tsc --noEmit`, `npm run lint`, `npm run build`.
3. Push do `main` uruchamia `.github/workflows/deploy.yml` (lint, build z basePath, deploy na Pages, ok. 1 do 2 minut).
4. Nigdy `git push --force`, `git reset --hard`, `git branch -D`, `git clean -f`.
