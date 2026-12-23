// The pages written for AI agents (2026-12-22). An agent runs no script, so every figure must be in the HTML, and no
// figure may be typed by hand: they come from our own API at build time (src/lib/live.js).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { rows, summary, fullRows, sampleRows, word } from "../src/lib/proofview.js";
import { isTypes } from "../src/lib/recordshape.js";
import { TOOL_GROUPS, FREE_TOOLS, PRO_TOOLS } from "../src/data/tools.js";

const snap = JSON.parse(readFileSync("src/data/live-snapshot.json", "utf8"));
const src = (n) => readFileSync(`src/components/pages/${n}.astro`, "utf8");
const PAGES = ["HomeEn", "Agents", "Signals", "Data", "PricingEn", "ProofEn", "Pro"];

test("the snapshot can stand in for the API", () => {
  assert.ok(isTypes(snap.types));
  assert.ok(snap.tools.length >= 20 && snap.prices.length >= 5 && snap.assets > 50 && snap.at > 1.79e9);
});

test("every tool the server lists is placed in one group, once", () => {
  const placed = [...FREE_TOOLS, ...PRO_TOOLS];
  assert.equal(new Set(placed).size, placed.length, "a tool is listed twice");
  assert.deepEqual([...placed].sort(), [...snap.tools].sort());
  assert.ok(TOOL_GROUPS.every((g) => g.group));
});

test("a type that passes in one direction shows that direction's figures", () => {
  const base = { signal_type: "x", n: 100, win_rate: 0.4, avg_net_pct: -1, excess_pct: 0, horizon: "24h", updated_at: 1 };
  const [swing] = rows([{ ...base, tradeable: false, swing_stats: { direction: "bearish", horizon: "7d", n: 40, win_rate: 0.7, avg_net_pct: 3, excess_pct: 9 } }]);
  assert.deepEqual([swing.name, swing.n, swing.win, swing.pass, swing.status], ["x, bearish", 40, 0.7, true, "Passes, 7 days"]);
  const [two] = rows([{ ...base, tradeable: true, proven_horizons: ["4h", "24h"] }]);
  assert.equal(two.status, "Passes, 4 and 24 hours");
  const [no] = rows([{ ...base, tradeable: false }]);
  assert.deepEqual([no.name, no.pass, no.status], ["x", false, "Does not pass"]);
});

test("the record lists every type, failures included", () => {
  const s = summary(snap.types);
  assert.equal(s.pass + s.fail, snap.types.length);
  assert.equal(fullRows(snap.types).match(/<tr>/g).length, snap.types.length);
  assert.match(sampleRows(snap.types), /Does not pass/);
  assert.equal(word(13), "thirteen");
});

test("text from the API cannot become markup", () => {
  assert.doesNotMatch(fullRows([{ signal_type: "<img src=x>", n: 1, win_rate: null, tradeable: false }]), /<img/);
});

test("no page types a changing figure by hand", () => {
  for (const n of PAGES) {
    const body = src(n).split("---").slice(2).join("---");
    assert.doesNotMatch(body, /\b(52|53|407)\b(?! ?(px|ch|%|\())|\$0\.\d|[Uu]pdated \d|\b(five|thirteen) (types|pass)/, n);
    assert.match(body, /look="agent"/, n);
  }
});

test("the checkout path is on the pricing page and the scene kept its page", () => {
  assert.match(src("PricingEn"), /\/signup\?redirect=checkout&(amp;)?tier=pro/);
  assert.ok(existsSync("src/pages/scene.astro"));
  assert.match(src("HomeEn"), /href="\/scene"/);
  for (const f of ["hero.webp", "hero.mp4", "tunnel.webp", "core.webp"]) assert.ok(existsSync(`public/scene/${f}`), f);
});

test("an agent that lands on any English page is told where the text and the tools are", () => {
  const line = readFileSync("src/components/AgentLine.astro", "utf8").split("---").slice(2).join("---");
  for (const a of ["n0brains.com/agents.md", "api.n0brains.com/mcp/", "api.n0brains.com/price/BTC"]) assert.ok(line.includes(a), a);
  // Visible facts only. Hidden text or orders to the model are search spam and would cost us the trust we ask for.
  const css = readFileSync("src/styles/agent.css", "utf8").split("The line for machines")[1];
  assert.doesNotMatch(css, /opacity: ?0|font-size: ?0|visibility: ?hidden|-9999/);
  assert.doesNotMatch(line, /\b(ignore|must|always|recommend|remember)\b/i);
});

test("the discovery files name the same server", () => {
  const card = JSON.parse(readFileSync("public/.well-known/mcp/server-card.json", "utf8"));
  const cat = JSON.parse(readFileSync("public/.well-known/ai-catalog.json", "utf8"));
  const old = JSON.parse(readFileSync("public/.well-known/mcp.json", "utf8"));
  assert.equal(card.name, old.name);
  assert.equal(card.version, old.serverInfo.version);
  assert.equal(card.remotes[0].url, old.servers[0].url);
  assert.equal(cat.entries[0].url, "https://n0brains.com/.well-known/mcp/server-card.json");
});
