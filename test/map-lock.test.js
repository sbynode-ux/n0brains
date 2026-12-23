// The map pages draw what the server's plan rule answers (ops #400): a lock for
// a coin outside the free plan, and a shortened range that says so. Without
// this a locked coin would read "heatmap is building", which is not true.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const PAGES = ["liqmap", "stock-liqmap"];
const read = (p) => readFileSync(new URL(`../src/pages/charts/${p}.astro`, import.meta.url), "utf8");
const script = (s) => s.match(/<script is:inline>([\s\S]*?)<\/script>/)[1];

for (const p of PAGES) {
  test(`${p}: the inline script parses (Astro does not check it)`, () => {
    assert.doesNotThrow(() => new vm.Script(script(read(p))));
  });

  test(`${p}: a locked map is drawn as a lock before anything else is fetched`, () => {
    const s = script(read(p));
    const lock = s.indexOf("if (data.pro_only)");
    const next = p === "liqmap" ? "data.candles = await" : "await Promise.all([";
    assert.ok(lock > 0 && lock < s.indexOf(next, s.indexOf("async function load()")), "lock comes first");
    assert.match(s, /d\.pro_only \? coin \+ " map: part of Pro"/);
    assert.match(s, /d\.pro_only \? PRO_LINK/);
  });

  test(`${p}: every map request carries the session, and the range follows the answer`, () => {
    const s = script(read(p));
    const calls = s.match(/fetch\((?:API \+ path|`\$\{API\}\/charts\/\$\{v\}-liqmap)[\s\S]*?\);/g) || [];
    assert.ok(calls.length >= 1);
    for (const c of calls) assert.match(c, /headers: authHeaders\(\)/, c);
    assert.match(s, /if \(data\.window_days\) \{ days = data\.window_days; syncTabs\(\); \}/);
    assert.match(s, /d\.plan_note/);
  });

  test(`${p}: the page does not promise every coin for free`, () => {
    assert.doesNotMatch(read(p), /Free and\s+live|all coins, programmatic/);
  });
}

test("the limit is told with its day, and nowhere is the whole map called free", () => {
  const file = (p) => readFileSync(new URL("../" + p, import.meta.url), "utf8");
  for (const p of PAGES) assert.match(read(p), /29\s+December 2026/);
  for (const p of ["src/components/pages/ChartsIndex.astro", "public/llms.txt", "public/llms-full.txt", ...["es", "ru", "tr"].map((l) => `src/i18n/dict/charts.${l}.ts`)])
    assert.doesNotMatch(file(p), /Coinglass \$299|here it's free|charging hundreds a month/, p);
  const docs = file("src/components/pages/DocsIndex.astro");
  for (const a of ["/liquidation-map/", "/liqmap/", "/liquidation-heatmap/", "/liq-heatmap/", "/levels/", "/cheatsheet/"])
    assert.ok(docs.split("\n").some((l) => l.includes("<code>" + a) && l.includes("Pro (all)")), a);
});

test("the charts index and its translations do not call the liquidation map free without limits", () => {
  const files = ["components/pages/ChartsIndex.astro", "i18n/dict/charts.es.ts", "i18n/dict/charts.ru.ts", "i18n/dict/charts.tr.ts"];
  for (const f of files) {
    const s = readFileSync(new URL(`../src/${f}`, import.meta.url), "utf8");
    assert.doesNotMatch(s, /\$299|299 (?:долл|dolar)/, f);
    assert.match(s, /BTC, ETH and SOL free, every coin with Pro\./, f);
  }
});
