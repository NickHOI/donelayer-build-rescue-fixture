import assert from "node:assert/strict";
import test from "node:test";

import { add } from "../src/add.ts";

test("adds positive values", () => {
  assert.equal(add(2, 3), 5);
});

test("adds equal values", () => {
  assert.equal(add(2, 2), 4);
});

test("adds zero values", () => {
  assert.equal(add(0, 0), 0);
});

test("adds inverse values", () => {
  assert.equal(add(-1, 1), 0);
});
