// @ts-check

/**
 * Build albizures' ESLint flat config.
 *
 * @param {import('./index.d.ts').Options} [_options] reserved for future presets
 * @returns {import('eslint').Linter.Config[]}
 */
export default function albizures(_options = {}) {
  return [{ name: "albizures/base" }];
}
