import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Exclude unpublished findings and dashboard code from downloadable bundles.
  turbopack: {
    resolveAlias: process.env.RESEARCH_PUBLIC === "true" ? {} : {
      "@/components/research-dashboard": "./src/components/research-unavailable.tsx",
    },
  },
  webpack(config) {
    if (process.env.RESEARCH_PUBLIC !== "true") {
      config.resolve.alias["@/components/research-dashboard"] = require.resolve("./src/components/research-unavailable.tsx");
    }
    return config;
  },
  typedRoutes: true,
  poweredByHeader: false,
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;


