// @ts-check
import { createRequire } from "node:module";
import js from "@eslint/js";

const require = createRequire(import.meta.url);

const typescriptFiles = ["**/*.ts", "**/*.tsx", "**/*.mts", "**/*.cts"];

/**
 * Build albizures' ESLint flat config.
 *
 * @param {import('./index.d.ts').Options} [options]
 * @returns {import('eslint').Linter.Config[]}
 */
export default function albizures({ typescript = false } = {}) {
  /** @type {import('eslint').Linter.Config[]} */
  const configs = [{ ...js.configs.recommended, name: "albizures/base" }];
  if (typescript) {
    // Loaded on demand because it needs `typescript`, an optional peer.
    const tseslint = require("typescript-eslint");
    // Upstream, most of these configs also apply to JavaScript.
    for (const config of tseslint.configs.recommended) {
      configs.push({ ...config, files: typescriptFiles });
    }
  }
  return configs;
}
