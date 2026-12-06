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

## License

MIT
