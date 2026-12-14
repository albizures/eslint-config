// @ts-check
import js from "@eslint/js";

/**
 * Build albizures' ESLint flat config.
 *
 * @returns {import('eslint').Linter.Config[]}
 */
export default function albizures() {
  return [{ ...js.configs.recommended, name: "albizures/base" }];
}
