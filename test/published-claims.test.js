import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, existsSync } from "node:fs";

// Published posts: no sentence without data behind it (audit of 2026-12-24). The generator lives in the satellites
// repository only, with its own tests; the copy that stood here had drifted from the one that runs.
const posts = ["intel", "blog"].flatMap((d) => readdirSync(`src/content/${d}`).filter((n) => /\.mdx?$/.test(n)).map((n) => `src/content/${d}/${n}`));
const read = (f) => readFileSync(f, "utf8").replace(/\r\n/g, "\n");

test("no post carries the empty weekly verdicts or the win rate nobody audited", () => {
  assert.ok(posts.length > 900);
  const bad = posts.filter((f) => /N\/A signals|Best performer: N\/A|BTC is the best-performing coin|46 ?% win|win.rate[^.\n]{0,40}46 ?%/i.test(read(f)));
  assert.deepEqual(bad, []);
  assert.ok(!existsSync("scripts/generate-intel.py"));
});

test("what a session page says about London is what its table says", () => {
  const num = (s) => (/\d/.test(s) ? Number(s.replace(/[^\d.]/g, "")) : null);
  let checked = 0;
  for (const f of posts.filter((p) => /session-flow-20/.test(p))) {
    const t = read(f), said = t.match(/All three majors are trading \*\*(above|below)/);
    if (!said) continue;
    const cells = (re) => (t.match(re)?.[1].split("|") ?? []).map(num);
    const london = cells(/^\| London \|(.+)\|$/m), now = cells(/^\| \*\*Current\*\* \|(.+)\|$/m);
    assert.equal(now.length, 3, f);
    now.forEach((v, i) => assert.ok(v && london[i] && (said[1] === "above" ? v > london[i] : v < london[i]), `${f} column ${i}`));
    checked++;
  }
  assert.ok(checked >= 28);
});
