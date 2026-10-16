// Full Next app profile from the Vibe Coding Toolkit: Next/TS presets,
// 350-line cap, server logger and Drizzle data boundaries.
import { defineConfig, globalIgnores } from "eslint/config";
import drizzle from "eslint-plugin-drizzle";
import base from "./eslint-rules/next-base.mjs";

export default defineConfig([
  ...base,
  {
    files: ["src/**/*.{ts,tsx}"],
    plugins: { drizzle },
    rules: {
      "quality/no-direct-console": ["error", { logger: "the server logger (remove client debug output)" }],
      "quality/no-direct-data-access": ["error", {
        modules: ["@/db", "@/db/index"], bindings: ["db", "getDb"],
        layers: ["/src/app/", "/src/components/"], extensions: [".tsx"],
      }],
      "drizzle/enforce-delete-with-where": ["error", { drizzleObjectName: ["db"] }],
      "drizzle/enforce-update-with-where": ["error", { drizzleObjectName: ["db"] }],
    },
  },
  {
    // Content catalogues are data tables, not logic; they are split per world
    // and band, but a single world file can exceed the code-size cap.
    files: ["src/content/**/*.ts"],
    rules: { "quality/max-lines": ["error", { max: 900 }] },
  },
  {
    files: ["scripts/**/*.{mjs,mts,ts}"],
    rules: { "quality/no-direct-console": "off" },
  },
  globalIgnores([".data/**", "drizzle/meta/**"]),
]);
