import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

export default function createNextConfig(phase: string): NextConfig {
  return {
    output: "standalone",
    distDir: phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next",
    trailingSlash: true,
    eslint: {
      ignoreDuringBuilds: true,
    },
    typescript: {
      ignoreBuildErrors: true,
    },
    outputFileTracingExcludes: {
      "*": [
        "./.next-dev/**",
        "./.next/cache/**",
        "./.aistudio/**",
        "./src/assets/**",
        "./public/**",
        "./uploads/**",
        "./node_modules/@firebase/**",
        "./node_modules/eslint/**",
        "./node_modules/typescript/**",
        "./node_modules/@types/**",
        "./node_modules/.cache/**",
        "./node_modules/sharp/**",
        "./node_modules/@img/**",
        "./node_modules/caniuse-lite/**",
        "./*.png",
        "./*.jpeg",
      ],
    },
    experimental: {
      optimizePackageImports: ["lucide-react", "framer-motion"],
      webpackMemoryOptimizations: true,
    },
    images: {
      unoptimized: true,
      remotePatterns: [
        {
          protocol: "https",
          hostname: "**.supabase.co",
          pathname: "/storage/v1/object/public/**",
        },
      ],
    },
    async headers() {
      return [
        {
          source: "/images/:path*",
          headers: [
            {
              key: "Cache-Control",
              value: "public, max-age=31536000, immutable",
            },
          ],
        },
        {
          source: "/(.*)",
          headers: [
            {
              key: "X-Content-Type-Options",
              value: "nosniff",
            },
            {
              key: "Referrer-Policy",
              value: "strict-origin-when-cross-origin",
            },
          ],
        },
      ];
    },
  };
}
