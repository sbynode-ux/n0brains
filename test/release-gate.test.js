import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { codeCommits, isContent, refused } from "../scripts/release-gate.mjs";

/** A small site repository: live, then whatever a test commits. */
function repo(t) {
  const d = mkdtempSync(join(tmpdir(), "gate-"));
  t.after(() => rmSync(d, { recursive: true, force: true }));
  const g = (...a) => execFileSync("git", ["-c", "user.name=t", "-c", "user.email=t@t", ...a], { cwd: d, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  const put = (file, text) => { mkdirSync(dirname(join(d, file)), { recursive: true }); writeFileSync(join(d, file), text); };
  const commit = (file, text = file) => { put(file, text); g("add", "-A"); g("commit", "-qm", file); return g("rev-parse", "HEAD"); };
  g("init", "-q", "-b", "main");
  return { d, g, put, commit, live: commit("src/pages/index.astro", "live") };
}
const POST = "src/content/blog/a-post.md";

test("what the daily writers change is content, everything else is code", () => {
  for (const f of [POST, "src/content/intel/2026-12-25-macro.md", "public/podcast/ep-11.mp3", "public/podcast.xml", "src/data/episodes.json"]) assert.ok(isContent(f), f);
  for (const f of ["src/pages/pricing.astro", "src/data/pro.js", "public/llms.txt", "server.json", ".github/workflows/deploy.yml", "src/content/config.ts", "src/content/blog/x/y.js", "scripts/release-gate.mjs"]) assert.ok(!isContent(f), f);
});

test("a day of posts goes out without a yes", (t) => {
  const r = repo(t);
  r.commit(POST);
  assert.deepEqual(refused(r.d, r.live, r.commit("public/podcast.xml"), []), []);
});

test("code goes out only with the mark, and a post on top does not carry it through", (t) => {
  const r = repo(t);
  r.g("checkout", "-qb", "work");
  const first = r.commit("src/pages/pricing.astro");
  const last = r.commit("src/data/pro.js");
  r.g("checkout", "-q", "main");
  r.commit(POST);
  r.g("merge", "-q", "--no-ff", "work", "-m", "Merge pull request #1");
  const head = r.commit("src/content/intel/b.md");
  assert.deepEqual(refused(r.d, r.live, head, []).sort(), [first, last].sort());
  assert.deepEqual(refused(r.d, r.live, head, [first]), [last], "a commit after the approved one is not covered");
  assert.deepEqual(refused(r.d, r.live, head, [last]), []);
  const quick = r.commit("src/pages/quick.astro");
  assert.deepEqual(refused(r.d, r.live, quick, [last]), [quick], "a direct push beside an approved change");
});

test("code typed into a merge is seen", (t) => {
  const r = repo(t);
  r.g("checkout", "-qb", "work");
  const mine = r.commit("src/pages/index.astro", "work");
  r.g("checkout", "-q", "main");
  const other = r.commit("src/pages/index.astro", "main");
  assert.throws(() => r.g("merge", "-q", "--no-ff", "work"));
  r.put("src/pages/index.astro", "neither");
  r.g("add", "-A");
  r.g("commit", "-qm", "merge");
  const merge = r.g("rev-parse", "HEAD");
  assert.ok(codeCommits(r.d, r.live, merge).includes(merge));
  assert.deepEqual(refused(r.d, r.live, merge, [mine, other]), [merge]);
});

test("the last good version may always go out again", (t) => {
  const r = repo(t);
  r.commit("src/pages/bad.astro");
  r.g("checkout", "-q", r.live);
  assert.deepEqual(refused(r.d, r.live, r.live, []), []);
});

test("the deploy asks before it installs or builds, with the whole history", () => {
  const y = readFileSync(new URL("../.github/workflows/deploy.yml", import.meta.url), "utf8");
  const asked = y.indexOf("node scripts/release-gate.mjs");
  assert.ok(asked > 0 && asked < y.indexOf("npm ci") && y.includes("fetch-depth: 0") && !/continue-on-error/.test(y));
  for (const need of ["actions: read", "statuses: read"]) assert.ok(y.includes(need), need);
});
