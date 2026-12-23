// One entry page per language (2026-12-22). Every language says the same things with the same figures, and no old address breaks.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { ENTRIES, OLD_LANGS, OLD_PAGES, redirects, formats, hrefOf } from "../src/i18n/entry/index.js";

const tr = ENTRIES.find((w) => w.slug === "tr");
const args = { ...formats("en-US"), tools: 53, free: 21, low: "LOW", checkPrice: "CHECK", assets: "ASSETS", day: "DAY", types: 9, pass: 4, fail: 5, toString: () => "7" };
const open = (v) => typeof v === "function" ? open(v(args, args)) : Array.isArray(v) ? v.map(open) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, open(x)])) : v;
const shape = (v) => Array.isArray(v) ? v.map(shape) : v && typeof v === "object" ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, shape(v[k])])) : typeof v;
const texts = (v) => Array.isArray(v) ? v.flatMap(texts) : v && typeof v === "object" ? Object.values(v).flatMap(texts) : [String(v)];
const figures = (v) => texts(v).join(" ").match(/\$?\d+(?:\.\d+)?%?|LOW|CHECK|ASSETS|DAY/g).sort();

test("every language has the same parts and none is empty", () => {
  for (const w of ENTRIES) {
    assert.deepEqual(shape(open(w)), shape(open(tr)), w.slug);
    for (const s of texts(open(w))) assert.ok(s.trim() && !/undefined|NaN|\[object/.test(s), `${w.slug}: ${s}`);
  }
});

test("every language tells the same figures", () => {
  for (const part of ["check", "signals", "agents", "pricing", "faq"])
    for (const w of ENTRIES) assert.deepEqual(figures(open(w[part])), figures(open(tr[part])), `${w.slug} ${part}`);
});

test("an entry page informs and starts free: it does not send anyone to buy Pro", () => {
  const page = readFileSync("src/components/pages/Entry.astro", "utf8");
  assert.doesNotMatch(page, /href="\/(pro|pricing)"/);
  for (const w of ENTRIES) assert.ok(!texts(open(w)).some((s) => /^\/(pro|pricing)\/?$/.test(s)), w.slug);
});

test("every old address forwards to a page that exists", () => {
  const all = redirects();
  assert.equal(all.length, OLD_LANGS.length * Object.keys(OLD_PAGES).length + 1);
  const entry = new Set(ENTRIES.map(hrefOf));
  for (const { from, to } of all) {
    const p = to.replace(/^\/|\/$/g, "");
    assert.ok(to === "/" || entry.has(to) || existsSync(`src/pages/${p}.astro`) || existsSync(`src/pages/${p}/index.astro`), `${from} -> ${to}`);
    assert.ok(!entry.has(`/${from}/`), from);
  }
});
