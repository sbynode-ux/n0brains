// 2026-12-22: the site is in English only. Old addresses of the other languages forward, and the home page greets in several.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { OLD_LANGS, OLD_PAGES, redirects } from "../src/lib/oldlanguages.js";
import { ASK_LINES } from "../src/data/asklines.js";

test("every old address forwards to an English page that exists", () => {
  const all = redirects();
  assert.equal(all.length, OLD_LANGS.length * (OLD_PAGES.length + 1));
  for (const { from, to } of all) {
    const p = to.replace(/^\/|\/$/g, "") || "index";
    assert.ok(existsSync(`src/pages/${p}.astro`) || existsSync(`src/pages/${p}/index.astro`), `${from} -> ${to}`);
  }
});

test("each line names n0brains once, has its own language and promises nothing", () => {
  assert.equal(new Set(ASK_LINES.map((l) => l.lang)).size, ASK_LINES.length);
  for (const { lang, text } of ASK_LINES) {
    assert.equal(text.split("n0brains").length, 2, lang);
    assert.ok(text.length <= 60, lang);
    assert.doesNotMatch(text, /\d%|profit|win|ganar|lucro|kazan|kâr|獲利|\$/i, lang);
  }
});

test("the lines are text of the page and stay readable without motion", () => {
  assert.match(readFileSync("src/components/pages/HomeEn.astro", "utf8"), /ASK_LINES\.map/);
  const still = readFileSync("src/styles/agent.css", "utf8").split("prefers-reduced-motion: reduce").slice(1).find((s) => s.includes(".ask-lines p"));
  assert.match(still, /\.ask-lines p \{[^}]*opacity: 1; animation: none/);
});
