// The letter is not a promise (ops #397): no page, dictionary or agent file sells a graded or A–F check again.
// The article archive, the changelog and the Proof page (its record of the letters) are left out on purpose.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const ROOTS = ["src/pages", "src/components", "src/layouts", "src/i18n", "public/openclaw"];
const LEFT_OUT = /changelog\.astro$|Proof\.astro$|proof\.(tr|es|ru)\.ts$/;
const TEXT = /\.(astro|ts|js|md|mdx|txt)$/;
const PROMISE = /\bA\s?[-–—]\s?F\b|\bA to F\b|graded (?:conditions|pre-trade|response|read|check)|conditions grade|trade[- ]grad(?:er|ing)|\bgrades? (?:your|any|a|every) trades?\b/i;

function files(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = join(dir, e.name).replaceAll("\\", "/");
    return e.isDirectory() ? files(p) : TEXT.test(p) && !LEFT_OUT.test(p) ? [p] : [];
  });
}

test("no page or dictionary promises a letter for a trade", () => {
  const all = ROOTS.flatMap(files);
  assert.ok(all.length > 60, "the walk found the pages");
  const found = all.flatMap((p) => readFileSync(p, "utf8").split("\n").flatMap((l, i) => (PROMISE.test(l) ? [`${p}:${i + 1} ${l.trim().slice(0, 90)}`] : [])));
  assert.deepEqual(found, []);
});

test("the pattern knows the sentences that were there", () => {
  for (const s of ["a graded <strong>A–F conditions", "get a graded A–F read", "grade   — A to F (with", "Same graded response as", "graded pre-trade checks", "a pre-trade conditions grader", "/check (grade any trade)", "n0brains grades your trades", "signal API and trade-grading engine"])
    assert.match(s, PROMISE, s);
  for (const s of ["a coverage grade", "realized R per entry grade", "Grade your own drawn horizontal levels", "Treasury, FTSE A-Fund"]) assert.doesNotMatch(s, PROMISE, s);
});
