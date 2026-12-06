import type { Linter } from "eslint";

/** Options for {@link albizures}. None yet; reserved for future presets. */
export interface Options {}

/** Build albizures' ESLint flat config. */
export default function albizures(options?: Options): Linter.Config[];
