import assert from "node:assert/strict";
import { test } from "node:test";

import { contrast, readableOn } from "./color.mjs";

test("contrast of black on white is 21", () => {
  assert.equal(Math.round(contrast("#000", "#fff")), 21);
});

test("picks the readable text colour", () => {
  assert.equal(readableOn("#4338ca"), "#ffffff");
  assert.equal(readableOn("#a5b4fc"), "#0f131a");
  assert.equal(readableOn("not-a-colour"), null);
});

test("default tokens pass 4.5:1 with their text colour", () => {
  for (const color of ["#4338ca", "#0e7490", "#be185d", "#a5b4fc", "#67e8f9", "#f9a8d4"]) {
    assert.ok(contrast(color, readableOn(color)) >= 4.5, color);
  }
});
