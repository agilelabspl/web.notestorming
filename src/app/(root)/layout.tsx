import { basePath, defaultLocale } from "@/lib/i18n";

// Osobny root layout tylko dla "/" (przekierowanie na /pl/).
// GitHub Pages nie obsługuje przekierowań po stronie serwera, a redirects()
// z next.config nie działa przy output: "export". Stąd meta http-equiv refresh.
const target = `${basePath}/${defaultLocale}/`;

export default function RootRedirectLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pl">
      <head>
        <meta httpEquiv="refresh" content={`0;url=${target}`} />
      </head>
      <body>{children}</body>
    </html>
  );
}
