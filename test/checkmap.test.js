import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { layout, reasons, liquidation, ordinaryMove, spread, price, signed, costLines } from "../src/lib/checkmap.js";
import { CHECK_STEPS, PAGES, stepPath } from "../src/lib/pagemark.js";

const examples = JSON.parse(readFileSync("src/data/check-examples.json", "utf8"));
const page = readFileSync("src/components/pages/Check.astro", "utf8");
const by = Object.fromEntries(examples.map((e) => [e.id, e]));

test("liquidation sits 100/leverage percent against the entry, on the losing side", () => {
  assert.equal(liquidation(100, "bullish", 20), 95);
  assert.equal(liquidation(100, "bearish", 20), 105);
  assert.equal(liquidation(100, "bullish", 1), null);
  assert.equal(liquidation(100, "bullish", null), null);
});

test("the ordinary move grows with the square root of the horizon", () => {
  assert.equal(ordinaryMove(3, 24), 3);
  assert.equal(ordinaryMove(3, 96), 6);
  assert.equal(ordinaryMove(null, 24), null);
});

test("every level is drawn inside the map, in price order, and labels never overlap", () => {
  const odd = [...examples,
    { asset: "X", side: "bullish", entry: 1, leverage: 100, stop: 0.999, target: 1.001, horizon_hours: 4, realized_daily_vol_pct: 0.1,
      terrain: { nearest_resistance: { price: 1.0001 }, nearest_support: { price: 0.9999 } } },
    { asset: "Y", side: "bearish", entry: 0.00001234, horizon_hours: 168, terrain: {} },
    { asset: "Z", side: "bullish", entry: 50, target: 500, leverage: 2, horizon_hours: 24, realized_daily_vol_pct: 4 }];
  for (const e of odd) {
    const m = layout(e);
    for (const col of [m.yours, m.market]) {
      const s = [...col].sort((a, b) => b.price - a.price);
      s.forEach((l, i) => {
        assert.ok(l.y >= 0 && l.y <= m.height, `${e.asset} ${l.key} y ${l.y}`);
        assert.ok(l.t >= 0 && l.t <= m.height, `${e.asset} ${l.key} t ${l.t}`);
        if (i) { assert.ok(l.y >= s[i - 1].y); assert.ok(l.t - s[i - 1].t >= 18.5, `${e.asset} ${s[i - 1].key}/${l.key} ${l.t - s[i - 1].t}`); }
      });
    }
  }
});

test("a liquidation price inside two ordinary moves is on the map, a far one is named under it", () => {
  const near = layout(by.sol), far = layout(by.eth);
  assert.ok(near.yours.some((l) => l.key === "liquidation"));
  assert.equal(near.far.liquidation, null);
  assert.ok(!far.yours.some((l) => l.key === "liquidation"));
  assert.ok(far.far.liquidation.price > by.eth.entry);
  assert.equal(far.far.clusters.length, 2);
});

test("no entry price, no map", () => assert.equal(layout({ entry: null }), null));

test("the unsupported lines are never shown, and a binding survival limit is not lost", () => {
  const r = reasons({
    flags: [{ check: "proven_edge", note: "x" }, { check: "event_risk", severity: "medium", note: "news", falsifier: "after it" }],
    supports: [{ check: "proven_edge", note: "y" }, { check: "risk_reward", note: "2.0" }],
    viability: { caps: [{ constraint: "liq_distance", binding: "close", falsifier: "less leverage" }, { constraint: "event_risk", binding: "again" },
      { constraint: "stop_missing", binding: "no stop" }] },
  });
  assert.deepEqual(r.against.map((f) => f.check), ["event_risk", "liq_distance"]);
  assert.equal(r.against[1].severity, "high");
  assert.deepEqual(r.favor.map((f) => f.check), ["risk_reward"]);
  assert.deepEqual(reasons({}), { against: [], favor: [] });
});

test("the shipped examples are complete, dated and carry no letter", () => {
  assert.deepEqual(examples.map((e) => e.id), ["sol", "eth", "btc"]);
  for (const e of examples) {
    assert.ok(e.realized_daily_vol_pct > 0 && e.computed_at > 1.79e9 && e.flags.length, e.id);
    for (const k of ["grade", "grade_score", "verdict", "score", "win_prob"]) assert.ok(!(k in e), `${e.id} ${k}`);
    assert.ok(![...e.flags, ...e.supports].some((f) => f.check === "proven_edge"));
  }
});

test("the page promises no letter, score or verdict", () => {
  for (const w of [/A[–-]F/, /\bd\.grade\b/, /grade_score/, /\bd\.verdict\b/, /\bd\.meter\b/, /GRADE/]) assert.doesNotMatch(page, w);
  assert.match(page, /Analytical content, not financial advice\./);
});

test("a step mark names the step only and can never be read as a page load", () => {
  for (const s of CHECK_STEPS) {
    assert.equal(stepPath(s), `/m/check-step/${s}.txt`);
    assert.doesNotMatch(stepPath(s), /^\/m\/([a-z]+)\/([a-z]+)\.txt$/);
  }
  assert.equal(stepPath("BTC long"), null);
  assert.ok(!PAGES.includes("check-step"));
  assert.match(readFileSync("src/pages/privacy.astro", "utf8"), /one per step/);
  for (const s of CHECK_STEPS) assert.ok(page.includes(`step("${s}")`), s);
});

test("prices and percentages read the way traders write them", () => {
  assert.deepEqual([price(45516.5), price(1475.35), price(57.6605), price(0.00001234)], ["45,517", "1,475.4", "57.66", "0.00001234"]);
  assert.deepEqual([signed(1.04), signed(-0.6), signed(0.01)], ["+1.0%", "−0.6%", "0.0%"]);
  assert.equal(spread([], 100, 10).length, 0);
});

test("costs: one line per market, spot has no funding, an unknown part is said and never counted as zero", () => {
  const leg = { fee_round_trip_pct: 0.09, slippage_round_trip_pct: 0.04 };
  const both = costLines({ costs: { venue: "hyperliquid", spot: { ...leg, total_pct: 0.13 }, futures: { ...leg, funding_over_horizon_pct: null, total_pct: null } } });
  assert.deepEqual(both.map((l) => [l.kind, l.total, l.parts.map((p) => p.name)]), [["spot", 0.13, ["fee", "slippage"]], ["futures", null, ["fee", "slippage", "funding"]]]);
  assert.equal(both[1].parts[2].pct, null);
  assert.deepEqual(costLines({}), []);                                  // an answer from before this field
});

test("the form asks spot or futures, sends it only when chosen, and closes leverage on spot", () => {
  for (const w of ['id="ck-m-spot"', 'id="ck-m-futures"', "if (market) body.market = market;", '$("ck-lev").disabled = m === "spot"']) assert.ok(page.includes(w), w);
});
