// 2026-12-16: the options source (CBOE delayed quotes) moved and blocks our server, so /charts/options-walls answers 502 for
// every covered symbol. The chart page skipped the overlay but kept an active "walls" toggle that drew nothing.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

test("the walls toggle leaves the bar when there are no walls to draw", () => {
  const page = readFileSync("src/pages/charts/stock-liqmap.astro", "utf8");
  assert.match(page, /data-ov="walls"/);
  assert.match(page, /wallsBtn\.style\.display = \(walls && /);
  assert.ok(page.indexOf("wallsBtn.style.display") < page.indexOf("render(data);", page.indexOf("data.walls = walls;")), "set before the chart is drawn");
});
