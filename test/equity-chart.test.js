// The curve box: an honest reason when no type passes, "unavailable" only for a real fault.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const src = readFileSync(new URL("../src/components/EquityChart.astro", import.meta.url), "utf8");
const body = src.slice(src.indexOf("  function pctRaw"), src.indexOf("  async function loadEquity"));
const T = { equityUnavailable: "UNAVAILABLE", noTypePasses: "NONE", allProvenCombined: "All", lines: "Lines" };

function render(...answers) {
  const els = {};
  const document = { getElementById: (id) => (els[id] ??= { innerHTML: "", textContent: "", hidden: false }) };
  const run = new Function("T", "document", body + "; return renderEquity;")(T, document);
  answers.forEach((a) => run(a));
  return els;
}
const empty = { proven_types: [], combined: [], by_type: {} };
const full = { proven_types: ["a"], combined: [{ t: 1, equity: 100 }, { t: 2, equity: 101 }],
  by_type: { a: [{ t: 1, equity: 100 }, { t: 2, equity: 101 }] }, by_type_return_pct: { a: 1 }, combined_return_pct: 1, n_signals: 2 };

test("no passing type: the reason is shown", () => {
  const e = render({ ...empty, proven_horizon_by_type: {} });
  assert.match(e["equity-chart"].innerHTML, /NONE/);
  assert.equal(e["equity-legend"].hidden, true);
});
test("a fault stays a fault", () => {
  for (const a of [empty, { ...empty, proven_horizon_by_type: {}, read_failed: true }, { error: "x" }, null, { ...empty, proven_horizon_by_type: {}, error: "x" }, { ...empty, proven_types: ["a"], proven_horizon_by_type: { a: "4h" } }])
    assert.match(render(a)["equity-chart"].innerHTML, /UNAVAILABLE/);
});
test("a curve that ends leaves no old legend, and one that returns has it again", () => {
  const gone = render(full, { ...empty, proven_horizon_by_type: {} });
  assert.equal(gone["equity-legend"].innerHTML + gone["equity-meta"].textContent, "");
  const back = render({ ...empty, proven_horizon_by_type: {} }, full);
  assert.equal(back["equity-legend"].hidden, false);
  assert.match(back["equity-chart"].innerHTML, /<svg/);
});
