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

`albizures()` returns an array of flat configs. It takes no options yet.

## Rules

`albizures()` applies ESLint's [recommended JavaScript rules](https://eslint.org/docs/latest/rules), the ones marked as recommended in that list. They come from `@eslint/js`, which is installed with this package.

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
