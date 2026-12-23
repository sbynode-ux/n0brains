// 2026-12-16: about 15 people a day load the site and nothing said where they came from. The page-load mark names the page
// group and the kind of site that linked here, and nothing else.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PAGES, SOURCES, pageGroup, sourceClass, markPath } from "../src/lib/pagemark.js";

const HOST = "n0brains.com";

test("a page is named by its group, whatever the language", () => {
  const want = { "/": "home", "/home/": "home", "/tr/": "home", "/check/": "check", "/pt/": "home", "/zh-hant/": "home", "/signup": "signup",
    "/docs/quickstart/": "docs", "/intel/smart-money-2026-09-12/": "intel", "/charts/liqmap/": "charts", "/pricing/?x=1": "pricing",
    "/something-new/": "other", "": "home" };
  for (const [path, group] of Object.entries(want)) assert.equal(pageGroup(path), group, path);
});

test("the source is the kind of site that linked here", () => {
  const want = [
    ["", "", "direct"],
    ["", "https://n0brains.com/check/", "internal"],
    ["", "https://www.n0brains.com/", "internal"],
    ["", "https://www.google.com/", "google"],
    ["", "https://www.google.com.tr/search", "google"],
    ["", "https://gemini.google.com/app", "gemini"],
    ["", "https://www.bing.com/search", "bing"],
    ["", "https://duckduckgo.com/", "search"],
    ["", "https://chatgpt.com/", "chatgpt"],
    ["", "https://claude.ai/chat/1", "claude"],
    ["", "https://www.perplexity.ai/", "perplexity"],
    ["", "https://t.co/abc", "x"],
    ["", "https://t.me/n0brainssignals", "telegram"],
    ["", "android-app://org.telegram.messenger/", "telegram"],
    ["", "https://bsky.app/profile/x", "bluesky"],
    ["", "https://www.youtube.com/watch", "youtube"],
    ["", "https://github.com/sbynode-ux", "github"],
    ["", "https://example.org/post", "other"],
    ["", "not a url", "other"],
  ];
  for (const [search, ref, source] of want) assert.equal(sourceClass(search, ref, HOST), source, ref || "(none)");
});

test("a tag on the link wins over the referrer, because apps send none", () => {
  assert.equal(sourceClass("?utm_source=telegram&utm_campaign=tg-news-mirror", "", HOST), "telegram");
  assert.equal(sourceClass("?utm_source=x", "https://www.google.com/", HOST), "x");
  assert.equal(sourceClass("?utm_source=bluesky", "", HOST), "bluesky");
  assert.equal(sourceClass("?utm_source=chatgpt.com", "", HOST), "chatgpt");
  assert.equal(sourceClass("?utm_source=mobile_app", "", HOST), "app");
  assert.equal(sourceClass("?utm_source=site&utm_medium=banner", "https://n0brains.com/", HOST), "internal");
  assert.equal(sourceClass("?utm_source=newsletter-7", "", HOST), "campaign");
  assert.equal(sourceClass("?gclid=abc", "https://www.google.com/", HOST), "ads");
  assert.equal(sourceClass("?utm_source=google&utm_medium=cpc", "", HOST), "ads");
});

test("a host that only ends like ours is not ours", () => {
  assert.equal(sourceClass("", "https://evil-n0brains.com/", HOST), "other");
  assert.equal(sourceClass("", "https://notgoogle.example/", HOST), "other");
});

test("every mark the page can ask for is one of the files that are built", () => {
  const odd = ["/", "/tr/check/", "/%00/..", "/CHECK", "/a/b/c/d", "/m/home/google.txt"];
  const refs = ["", "https://x.com/", "javascript:alert(1)", "https://a.b.c.d.e/", "https://n0brains.com/"];
  const tags = ["", "?utm_source=../../etc", "?utm_source=%2F%2F", "?utm_source=Telegram", "?utm_medium=cpc"];
  for (const p of odd) for (const r of refs) for (const t of tags) {
    const m = /^\/m\/([a-z]+)\/([a-z]+)\.txt$/.exec(markPath(p, t, r, HOST));
    assert.ok(m, markPath(p, t, r, HOST));
    assert.ok(PAGES.includes(m[1]) && SOURCES.includes(m[2]), m[0]);
  }
});

test("both layouts ask for the mark, and the privacy page says so", () => {
  for (const f of ["src/layouts/BaseLayout.astro", "src/layouts/CoverLayout.astro"]) {
    const text = readFileSync(f, "utf8");
    assert.match(text, /import PageMark from/, f);
    assert.match(text, /<PageMark \/>/, f);
  }
  assert.match(readFileSync("src/pages/privacy.astro", "utf8"), /page-load mark/i);
  assert.match(readFileSync("src/components/PageMark.astro", "utf8"), /navigator\.webdriver/);
});

test("crawlers are told to leave the marks alone", () => {
  const robots = readFileSync("public/robots.txt", "utf8");
  const groups = robots.split(/\n(?=User-agent:)/).filter((g) => g.startsWith("User-agent:"));
  assert.ok(groups.length >= 2);
  for (const g of groups) assert.match(g, /Disallow: \/m\//, g.split("\n")[0]);
});
