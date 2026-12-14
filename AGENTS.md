# @albizures/eslint-config

The published ESLint flat config package. Plain ESM JavaScript, no build step.

- `index.js` holds the `albizures(options)` factory, and `index.d.ts` holds its hand-written types. Keep the two in sync.
- The `eslint` peer range is `^10` only.
- Check your work with `pnpm lint` (the repo lints itself with its own config) and `pnpm test` (a `node:test` smoke test).
- Publish by hand: bump `version`, then run `pnpm publish`.
- Work is tracked in forge-records, Project `eslint-config`, not in the central workspace tracker (`../.scratch/`) or on GitHub.
