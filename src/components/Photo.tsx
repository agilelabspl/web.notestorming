import { asset } from "@/lib/paths";

/** Zdjęcie responsywne z wariantów WebP: {base}-{w}.webp (bez optymalizacji serwerowej). */
export function Photo({
  base,
  widths,
  alt,
  sizes,
  className,
  priority = false,
}: {
  base: string;
  widths: number[];
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
}) {
  const srcSet = widths.map((w) => `${asset(`${base}-${w}.webp`)} ${w}w`).join(", ");
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={asset(`${base}-${widths[widths.length - 1]}.webp`)}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      className={className}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
    />
  );
}
