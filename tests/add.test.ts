import assert from "node:assert/strict";
import test from "node:test";

import { add } from "../src/add.ts";

test("adds two different values", () => {
  assert.equal(add(2, 3), 5);
});

test("intentionally fails for DoneLayer Build Rescue", () => {
  assert.equal(add(2, 2), 5);
});
