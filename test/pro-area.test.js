// The Pro area (2026-12-22, the owner could not find it): one list feeds the page, its text twin and the agent guide.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PRO, ANSWERS, CHANGES } from "../src/data/pro.js";
import { PRO_TOOLS, FREE_TOOLS } from "../src/data/tools.js";
import { pageGroup } from "../src/lib/pagemark.js";

const read = (p) => readFileSync(p, "utf8");
const snap = JSON.parse(read("src/data/live-snapshot.json"));

test("every Pro tool is explained and no free tool is sold", () => {
  assert.deepEqual(Object.keys(PRO).sort(), [...PRO_TOOLS].sort());
  assert.ok(FREE_TOOLS.every((t) => !PRO[t]));
  for (const [t, p] of Object.entries(PRO)) assert.ok(p.ask.length > 9 && p.get.length > 9, t);
});

test("a call price is only named for an address that has one", () => {
  const sold = new Set(snap.prices.map((e) => e.path.split("/")[2]));
  for (const [t, p] of Object.entries(PRO)) if (p.call) assert.ok(sold.has(p.call), `${t}: ${p.call}`);
});

test("the shown answers come from Pro tools and promise nothing", () => {
  assert.ok(ANSWERS.length >= 5 && CHANGES.length >= 5);
  for (const a of ANSWERS) assert.ok(PRO_TOOLS.includes(a.tool), a.tool);
  const all = JSON.stringify([PRO, ANSWERS, CHANGES]) + read("src/components/pages/Pro.astro");
  assert.doesNotMatch(all, /guarantee|\bproven\b|win[- ]rate|\bprofit(s|able)?\b/i);
});

test("Pro can be reached from every header, the phone menu, the footer, home, pricing and the agent pages", () => {
  const base = read("src/layouts/BaseLayout.astro");
  assert.equal(base.match(/href="\/pro"/g).length, 4);          // English header, other languages, phone header, phone menu
  for (const f of ["components/FooterEn", "components/pages/HomeEn", "components/pages/PricingEn", "components/pages/Agents"]) assert.match(read(`src/${f}.astro`), /href="\/pro"/, f);
  for (const f of ["src/components/AgentLine.astro", "src/pages/agents.md.js", "public/llms.txt"]) assert.match(read(f), /\/pro\.md/, f);
  assert.equal(pageGroup("/pro/"), "pro");
  assert.equal(pageGroup("/proof/"), "proof");
});

test("the reference says Pro for every address the Pro list names", () => {
  const docs = read("src/components/pages/DocsIndex.astro").split("\n").filter((l) => l.includes("method-get"));
  // These two open on a free key within limits, and say so in their own row.
  const limited = new Set(["/signals", "/liquidation-map/{coin}"]);
  for (const { rest } of Object.values(PRO)) {
    if (!rest || limited.has(rest)) continue;
    const row = docs.filter((l) => l.replaceAll("{'{", "{").replaceAll("}'}", "}").includes(`<code>${rest}`));
    assert.ok(row.length && row.some((l) => l.includes("<td>Pro</td>")), rest);
  }
});
