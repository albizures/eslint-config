import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import process from "node:process";
import { test } from "node:test";
import { ESLint } from "eslint";
import albizures from "../index.js";

async function lint(code, { filePath = "sample.js", options } = {}) {
  const eslint = new ESLint({
    overrideConfigFile: true,
    overrideConfig: albizures(options),
  });
  const [result] = await eslint.lintText(code, { filePath });
  return result;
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
  assert.deepEqual(
    result.messages.map((message) => message.ruleId),
    ["no-unused-vars"],
  );
});

test("typescript: true reports typescript-eslint's recommended rules in TypeScript files", async () => {
  for (const filePath of ["sample.ts", "sample.tsx", "sample.mts", "sample.cts"]) {
    const result = await lint("export const answer: any = 42;\n", {
      filePath,
      options: { typescript: true },
    });
    assert.deepEqual(
      result.messages.map((message) => message.ruleId),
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
  assert.deepEqual(
    result.messages.map((message) => message.ruleId),
    ["no-unused-vars"],
  );
});

test("needs typescript only when the typescript option is on", () => {
  const base = runWithoutTypescript("albizures()");
  assert.equal(base.status, 0, base.stderr);

  const withOption = runWithoutTypescript("albizures({ typescript: true })");
  assert.notEqual(withOption.status, 0);
  assert.match(withOption.stderr, /Cannot find module 'typescript'/);
});
