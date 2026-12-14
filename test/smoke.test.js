import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import process from "node:process";
import { test } from "node:test";
import { ESLint } from "eslint";
import albizures from "../index.js";

function createESLint({ options, projectConfigs = [] } = {}) {
  return new ESLint({
    overrideConfigFile: true,
    overrideConfig: [...albizures(options), ...projectConfigs],
  });
}

async function lint(code, { filePath = "sample.js", options } = {}) {
  const [result] = await createESLint({ options }).lintText(code, { filePath });
  return result;
}

function ruleIds(result) {
  return result.messages.map((message) => message.ruleId);
}

/** Evaluate an expression in a process where `typescript` can't be resolved. */
function runWithoutTypescript(expression) {
  const script = `
    import Module from "node:module";
    const resolve = Module._resolveFilename;
    Module._resolveFilename = function (request, ...rest) {
      if (request === "typescript") {
        throw Object.assign(new Error("Cannot find module 'typescript'"), {
          code: "MODULE_NOT_FOUND",
        });
      }
      return resolve.call(this, request, ...rest);
    };
    const { default: albizures } = await import("./index.js");
    ${expression};
  `;
  return spawnSync(
    process.execPath,
    ["--input-type=module", "--eval", script],
    { cwd: `${import.meta.dirname}/..`, encoding: "utf8" },
  );
}

test("returns a flat config array", () => {
  assert.ok(Array.isArray(albizures()));
});

test("ESLint loads the config and lints a file", async () => {
  const result = await lint("const answer = 42;\n");
  assert.equal(result.fatalErrorCount, 0);
});

test("reports problems from ESLint's recommended rules", async () => {
  const result = await lint("const answer = 42;\n");
  assert.deepEqual(ruleIds(result), ["no-unused-vars"]);
});

test("typescript: true reports typescript-eslint's recommended rules in TypeScript files", async () => {
  for (const filePath of ["sample.ts", "sample.tsx", "sample.mts", "sample.cts"]) {
    const result = await lint("export const answer: any = 42;\n", {
      filePath,
      options: { typescript: true },
    });
    assert.deepEqual(
      ruleIds(result),
      ["@typescript-eslint/no-explicit-any"],
      filePath,
    );
  }
});

test("typescript: true leaves JavaScript files to the JavaScript rules", async () => {
  const result = await lint('const fs = require("node:fs");\n', {
    filePath: "sample.cjs",
    options: { typescript: true },
  });
  assert.deepEqual(ruleIds(result), ["no-unused-vars"]);
});

test("needs typescript only when the typescript option is on", () => {
  const base = runWithoutTypescript("albizures()");
  assert.equal(base.status, 0, base.stderr);

  const withOption = runWithoutTypescript("albizures({ typescript: true })");
  assert.notEqual(withOption.status, 0);
  assert.match(withOption.stderr, /Cannot find module 'typescript'/);
});

test("ignores dist, build and coverage at any depth, for the project's own configs too", async () => {
  const eslint = createESLint({
    projectConfigs: [{ files: ["**/*.js", "**/*.vue"] }],
  });
  for (const filePath of [
    "dist/sample.js",
    "build/sample.js",
    "coverage/sample.js",
    "packages/app/dist/sample.js",
    "packages/app/build/assets/sample.js",
    "packages/app/coverage/sample.js",
    "dist/sample.vue",
  ]) {
    assert.equal(await eslint.isPathIgnored(filePath), true, filePath);
  }
  for (const filePath of ["src/sample.js", "src/sample.vue", "src/build.js"]) {
    assert.equal(await eslint.isPathIgnored(filePath), false, filePath);
  }
});

test("ignores adds the project's patterns to the defaults", async () => {
  const eslint = createESLint({
    options: { ignores: ["**/generated/"] },
  });
  assert.equal(await eslint.isPathIgnored("src/generated/sample.js"), true);
  assert.equal(await eslint.isPathIgnored("dist/sample.js"), true);
  assert.equal(await eslint.isPathIgnored("src/sample.js"), false);
});

test("a negated ignores pattern brings a default back", async () => {
  const options = { ignores: ["!**/build/"] };
  for (const filePath of ["build/sample.js", "packages/app/build/sample.js"]) {
    const result = await lint("const answer = 42;\n", { filePath, options });
    assert.deepEqual(ruleIds(result), ["no-unused-vars"], filePath);
  }
  assert.equal(
    await createESLint({ options }).isPathIgnored("dist/sample.js"),
    true,
  );
});
