import type { Metadata } from "next";
import { basePath, defaultLocale } from "@/lib/i18n";

const target = `${basePath}/${defaultLocale}/`;

export const metadata: Metadata = {
  title: "Notestorming®",
  robots: { index: false, follow: false },
  alternates: { canonical: target },
};

export default function RootRedirect() {
  return (
    <p>
      <a href={target}>Przejdź do strony Notestorming</a>
    </p>
  );
}
