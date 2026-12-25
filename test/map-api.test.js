import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { COINGLASS, FAQ } from "../src/data/mapapi.js";
import { APPS, CONFIG, DIFFERENT } from "../src/data/clients.js";
const page = readFileSync(new URL("../src/pages/liquidation-map-api.astro", import.meta.url), "utf8");
test("what we say about CoinGlass is dated, sourced and not old", () => {
  assert.ok((Date.now() - Date.parse(COINGLASS.readAt)) / 864e5 < 120, "read CoinGlass's own pages again, then move the day");
  for (const [, url] of COINGLASS.sources) assert.match(url, /^https:\/\/docs\.coinglass\.com\//);
  assert.doesNotMatch(page, /\$(879|699)/, "their price stands in mapapi.js only");
});
test("the map page promises no direction and carries the disclaimer", () => {
  assert.match(page, /Analytical content, not financial advice\./);
  assert.match(page, /Which way the price will go/);
  assert.doesNotMatch(page + JSON.stringify(FAQ("$0.01")), /accura|guarantee|predict|best |win rate/i);
});
test("no agent product is listed twice in one list, and every one says how", () => {
  for (const list of [APPS, DIFFERENT]) assert.equal(new Set(list.map((a) => a.name)).size, list.length);
  assert.equal(new Set(CONFIG).size, CONFIG.length);
  assert.ok(APPS.every((a) => a.how && a.needs) && DIFFERENT.every((d) => d.what));
});

// Owner, 2026-12-24: Pro reads 2,000 maps a day, Data 20,000 for $99. The same numbers stand in the server (map_quota.py).
test("every page that names the Data plan names the same price and limits", () => {
  const read = (f) => readFileSync(new URL("../" + f, import.meta.url), "utf8");
  for (const f of ["src/components/pages/PricingEn.astro", "src/pages/terms.astro", "src/data/mapapi.js", "public/llms.txt", "public/llms-full.txt"]) {
    const s = read(f);
    for (const w of ["$99", "2,000", "20,000"]) assert.ok(s.includes(w), f + " misses " + w);
  }
  assert.doesNotMatch(read("src/components/pages/About.astro") + read("src/pages/liquidation-map-api.astro"), /no tiers above|only paid plan/);
});
