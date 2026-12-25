import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { rows, summary, sampleRows, fullRows, passText, whyNot } from "../src/lib/proofview.js";

const snap = JSON.parse(readFileSync("src/data/live-snapshot.json", "utf8"));
const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? (e.name === "content" ? [] : walk(`${d}/${e.name}`)) : [`${d}/${e.name}`]));

test("only proofview decides whether a type passes", () => {
  const own = walk("src").filter((f) => /\.(astro|js|ts)$/.test(f) && f !== "src/lib/proofview.js")
    .filter((f) => /\.(tradeable|swing_stats)\b/.test(readFileSync(f, "utf8")));
  assert.deepEqual(own, []);
  for (const f of ["src/pages/charts/win-rate.astro", "src/pages/dashboard.astro", "src/components/pages/ProofEn.astro"])
    assert.match(readFileSync(f, "utf8"), /from "(\.\.\/)+lib\/proofview\.js"/, f);
});

test("a day without a passing type reads right", () => {
  const none = snap.types.map((t) => ({ ...t, tradeable: false, swing_stats: null, proven_horizons: [], directions_proven: [] }));
  const s = summary(none);
  assert.deepEqual([s.pass, s.fail], [0, none.length]);
  assert.equal(passText(0), "No type passes our test right now");
  assert.equal(passText(1), "One type passes our test");
  assert.equal(passText(5), "Five types pass our test");
  assert.equal(sampleRows(none).match(/<tr>/g).length, 5);
  assert.doesNotMatch(fullRows(none), /Passes/);
});

test("a type that passes for one side says which", () => {
  const t = { signal_type: "x", n: 100, win_rate: 0.48, avg_net_pct: -0.04, excess_pct: 0.7, ci_low_pct: 0.2, tradeable: true, proven_horizons: ["4h", "24h"], directions_proven: ["bearish"] };
  assert.equal(rows([t])[0].status, "Passes (bearish), 4 and 24 hours");
  assert.equal(rows([{ ...t, directions_proven: ["bearish", "bullish"] }])[0].status, "Passes, 4 and 24 hours");
});

test("the reason for a failure follows from the row's own figures", () => {
  const r = { n: 100, excess: 1, low: 0.5, avg: 1 };
  assert.equal(whyNot({ ...r, n: 29 }), "too few signals");
  assert.equal(whyNot({ ...r, excess: -1, low: -2 }), "did worse than BTC");
  assert.equal(whyNot({ ...r, low: 0 }), "lead over BTC not certain");
  assert.equal(whyNot({ ...r, avg: -1 }), "lost money after cost");
  assert.equal(whyNot(r), "neither side passes on its own");
});

test("the texts for assistants tell the same rule, and nothing says audited", () => {
  const rule = "only when one side of it, long or short, over the last 30 days or the last 14 had 30 or more signals, beat Bitcoin with 95% confidence AND made money after an assumed 0.13% trading cost";
  for (const f of ["public/llms.txt", "public/llms-full.txt"]) assert.ok(readFileSync(f, "utf8").includes(rule), f);
  const said = [...walk("src"), ...walk("public")].filter((f) => /\.(astro|js|ts|txt|md)$/.test(f) && !/changelog/.test(f))
    .filter((f) => /audited (live|win|per-type|on)|\baudited ~/i.test(readFileSync(f, "utf8")));
  assert.deepEqual(said, []);
});

test("modeled dollars on the maps are called an estimate", () => {
  assert.match(readFileSync("src/pages/charts/liqmap.astro", "utf8"), /venue === "cex" \? "estimated liquidation"[\s\S]*fmtUsd\(usd\)/);
  assert.match(readFileSync("src/pages/charts/liqmap.astro", "utf8"), /venue === "cex" \? "est\. "/);
  assert.match(readFileSync("src/pages/charts/stock-liqmap.astro", "utf8"), /venue === "est" \? "estimated liquidation"/);
});

test("a strategy card leaves it to its live status whether its cell passes", () => {
  const s = readFileSync("src/pages/docs/strategies.astro", "utf8");
  assert.doesNotMatch(s, /this cell passes|the gate proves|passes at the|the passing horizon is/i);
});
