import type { Linter } from "eslint";

export interface Options {
  /**
   * Also apply typescript-eslint's recommended rules to TypeScript files.
   * Needs `typescript` installed in the project.
   *
   * @default false
   */
  typescript?: boolean;

  /**
   * Patterns to ignore across the whole config, added after the defaults:
   * `dist`, `build` and `coverage` directories at any depth. To bring a default
   * back, pass its pattern negated with a leading `!`, as the README shows.
   *
   * @default []
   */
  ignores?: string[];
}

/** Build albizures' ESLint flat config. */
export default function albizures(options?: Options): Linter.Config[];
