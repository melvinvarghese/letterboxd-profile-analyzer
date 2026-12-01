import test from "node:test";
import assert from "node:assert/strict";
import { readdir } from "node:fs/promises";
import { POSTERS } from "../lib/posters.mjs";

test("homepage poster list matches public/posters", async () => {
  const files = (await readdir(new URL("../public/posters/", import.meta.url)))
    .filter((f) => f.endsWith(".webp"))
    .sort();
  assert.deepEqual([...POSTERS].sort(), files);
  assert.ok(POSTERS.length >= 20, "need at least one full wall (20) of posters");
});
