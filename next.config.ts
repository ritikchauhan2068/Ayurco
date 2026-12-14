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
    outputFileTracingExcludes: {
      "*": [
        "./.next-dev/**",
        "./public/**",
        "./uploads/**",
        "./node_modules/@firebase/**",
        "./node_modules/eslint/**",
        "./node_modules/typescript/**",
        "./node_modules/@types/**",
        "./node_modules/sharp/**",
        "./node_modules/@img/**",
        "./node_modules/@swc/**",
        "./node_modules/caniuse-lite/**",
        "./node_modules/.cache/**",
        "./*.png",
        "./*.jpeg",
      ],
    },
    experimental: {
      optimizePackageImports: ["lucide-react", "framer-motion"],
    },
    images: {
      unoptimized: true,
    },
  };
}
