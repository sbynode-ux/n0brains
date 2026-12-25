// Every pay-per-call product on the price list has its own words on both pages, and the written count is the real one.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (p) => readFileSync(new URL("../" + p, import.meta.url), "utf8");
const prices = JSON.parse(read("src/data/live-snapshot.json")).prices;

for (const p of ["src/components/pages/PricingEn.astro", "src/pages/docs/x402.astro"]) {
  test(`${p} names every product`, () => {
    const src = read(p);
    for (const e of prices) assert.ok(src.includes(`"${e.path.split("/")[2]}": "`), e.path);
  });
}

test("llms-full.txt says the real count and the lowest price", () => {
  const low = Math.min(...prices.map((e) => Number(e.price.slice(1))));
  assert.ok(read("public/llms-full.txt").includes(`| ${prices.length} pay-per-call routes from $${low},`));
});
