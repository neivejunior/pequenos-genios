import type { NextConfig } from "next";

// Cache Components stays off: almost every page reads the parent's session and
// child data, so request-time rendering is the safer default (no risk of
// caching one family's data for another). Static content lives in TypeScript
// modules and costs no I/O. Revisit when public pages are added.
const nextConfig: NextConfig = {
  poweredByHeader: false,
  serverExternalPackages: ["@electric-sql/pglite", "@react-pdf/renderer", "pino"],
  outputFileTracingIncludes: {
    "/api/pdf/[slug]": ["./assets/fonts/**/*"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
