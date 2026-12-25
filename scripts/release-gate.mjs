// The release lock of the site (owner, 2026-12-25; ops #584): merged is live here, so the deploy asks before it builds.
// Posts, market reports and podcast episodes go out by themselves. Everything else goes out only as part of a version the
// owner said yes to: the last commit of its pull request then carries the mark "release-line" (n0brains-satellites
// evo/release-line/version.py sets it). Merge with a merge commit: a squash makes a commit nobody approved.
// What is live is the commit of the last deploy that succeeded. Going back is never locked: run the last good deploy again.
import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";

export const MARK = "release-line";
const CONTENT = [/^src\/content\/(blog|intel)\/[^/]+\.mdx?$/, /^public\/podcast\//, /^public\/podcast\.xml$/, /^src\/data\/episodes\.json$/];
export const isContent = (file) => CONTENT.some((r) => r.test(file));

const git = (cwd, ...a) => execFileSync("git", a, { cwd, encoding: "utf8", maxBuffer: 1 << 28 });
const lines = (s) => s.split("\n").filter(Boolean);

/** Commits between what is live and what would ship that change more than content. A merge counts when it changed something itself. */
export function codeCommits(cwd, live, head) {
  return lines(git(cwd, "rev-list", head, `^${live}`)).filter((c) =>
    lines(git(cwd, "-c", "core.quotepath=off", "diff-tree", "--root", "--no-commit-id", "--name-only", "-r", "--cc", c)).some((f) => !isContent(f)));
}

/** The code commits that are in no approved commit: [] means it may go out. */
export function refused(cwd, live, head, approved) {
  const code = codeCommits(cwd, live, head);
  if (!code.length || !approved.length) return code;
  const open = new Set(lines(git(cwd, "rev-list", head, `^${live}`, ...approved.map((a) => `^${a}`))));
  return code.filter((c) => open.has(c));
}

async function api(path) {
  const r = await fetch(`https://api.github.com/repos/${process.env.GITHUB_REPOSITORY}/${path}`, {
    headers: { Accept: "application/vnd.github+json", Authorization: `Bearer ${process.env.GITHUB_TOKEN}` },
  });
  if (!r.ok) throw new Error(`GitHub answered ${r.status} for ${path}`);
  return r.json();
}

async function main() {
  const cwd = process.cwd();
  const head = git(cwd, "rev-parse", "HEAD").trim();
  const runs = await api("actions/workflows/deploy.yml/runs?branch=main&status=success&per_page=1");
  const live = runs.workflow_runs?.[0]?.head_sha;
  if (!live) throw new Error("no successful deploy found: what is live is not known");
  const approved = [];
  if (codeCommits(cwd, live, head).length) {
    for (const c of lines(git(cwd, "rev-list", head, `^${live}`))) {
      const s = await api(`commits/${c}/status`);
      if (s.statuses.some((x) => x.context === MARK && x.state === "success")) approved.push(c);
    }
  }
  const no = refused(cwd, live, head, approved);
  if (no.length) {
    for (const c of no) console.error("not in an approved version: " + git(cwd, "log", "-1", "--format=%h %an: %s", c).trim());
    throw new Error("the release lock is closed: this code is in no version the owner said yes to (ops #584)");
  }
  console.log(`release lock: open (${live.slice(0, 9)}..${head.slice(0, 9)})`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((e) => { console.error("STOP: " + e.message); process.exit(1); });
}
