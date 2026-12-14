import assert from "node:assert/strict";
import { test } from "node:test";
import { ESLint } from "eslint";
import albizures from "../index.js";

async function lint(code) {
  const eslint = new ESLint({
    overrideConfigFile: true,
    overrideConfig: albizures(),
  });
  const [result] = await eslint.lintText(code, { filePath: "sample.js" });
  return result;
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
