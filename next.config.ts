import type { NextConfig } from "next";

// Na GitHub Pages strona żyje pod /web.notestorming (ustawiane w workflow).
// Lokalnie i po podpięciu domeny notestorming.pl: pusty basePath.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  // Statyczny eksport (krok 1). cacheComponents i partialPrefetching
  // nie są wspierane przy output: "export" (docs: guides/static-exports.md).
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
