import type { Linter } from "eslint";

export interface Options {
  /**
   * Also apply typescript-eslint's recommended rules to TypeScript files.
   * Needs `typescript` installed in the project.
   *
   * @default false
   */
  typescript?: boolean;
}

/** Build albizures' ESLint flat config. */
export default function albizures(options?: Options): Linter.Config[];
