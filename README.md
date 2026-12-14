# @albizures/eslint-config

My shared ESLint [flat config](https://eslint.org/docs/latest/use/configure/configuration-files). It requires ESLint 10.

## Install

```sh
pnpm add -D eslint @albizures/eslint-config
```

## Usage

```js
// eslint.config.js
import { defineConfig } from "eslint/config";
import albizures from "@albizures/eslint-config";

export default defineConfig([
  albizures(),
  // your own configs
]);
```

`albizures()` returns an array of flat configs. Pass it [options](#options) to change what it covers.

## Rules

`albizures()` applies ESLint's [recommended JavaScript rules](https://eslint.org/docs/latest/rules), the ones marked as recommended in that list. They come from `@eslint/js`, which is installed with this package.

## Options

### `typescript`

Off by default. `albizures({ typescript: true })` also applies typescript-eslint's [recommended rules](https://typescript-eslint.io/users/configs#recommended) to TypeScript files: `.ts`, `.tsx`, `.mts` and `.cts`. JavaScript files keep only the JavaScript rules. Rules that need type information aren't included.

`typescript-eslint` is installed with this package, but the option needs `typescript` in your project, from 4.8.4 up to but not including 6.1:

```sh
pnpm add -D typescript@~6.0.0
```

```js
// eslint.config.js
import { defineConfig } from "eslint/config";
import albizures from "@albizures/eslint-config";

export default defineConfig([albizures({ typescript: true })]);
```

Projects that leave the option off don't need `typescript`.

### `ignores`

`albizures()` skips `dist`, `build` and `coverage` directories at any depth. This covers the whole config, including configs you add yourself. The default patterns are `**/dist/`, `**/build/` and `**/coverage/`. ESLint already ignores `node_modules` and `.git`.

Pass `ignores` to skip more. Your [patterns](https://eslint.org/docs/latest/use/configure/ignore) are added after the defaults, so a negated one brings a default back:

```js
// eslint.config.js
import { defineConfig } from "eslint/config";
import albizures from "@albizures/eslint-config";

export default defineConfig([
  albizures({
    ignores: [
      "**/generated/", // also skip these
      "!**/build/", // lint these again
    ],
  }),
]);
```

## Globals

The config declares no globals, because each project runs in its own environment. Until you declare yours, `no-undef` reports names such as `console` and `process`. The [`globals`](https://github.com/sindresorhus/globals) package lists them by environment:

```sh
pnpm add -D globals
```

```js
// eslint.config.js
import { defineConfig } from "eslint/config";
import globals from "globals";
import albizures from "@albizures/eslint-config";

export default defineConfig([
  albizures(),
  { languageOptions: { globals: globals.node } },
]);
```

Use `globals.browser` for browser code. To declare only a few names, list them yourself: `globals: { console: "readonly", process: "readonly" }`.

## License

MIT
