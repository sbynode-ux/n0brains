import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

// No page may promise a letter for a trade, or call a signal type proven. API field and flag names stay as they are.
const root = fileURLToPath(new URL('..', import.meta.url));
const SKIP = /content|changelog|[\\/]blog|[\\/]intel|podcast/;
function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = join(dir, e.name);
    if (SKIP.test(p.slice(root.length))) return [];
    return e.isDirectory() ? walk(p) : /\.(astro|ts|txt|md)$/.test(p) ? [p] : [];
  });
}
const files = [...walk(join(root, 'src')), ...walk(join(root, 'public'))];
const BANNED = /A–F|A to F|graded (pre-trade|conditions|response|read)|marked \*\*proven|forward-return proven|proven (signals?|types?|voters|win-rate|signal types?)\b|swing-proven (·|at)/i;

test('no page promises a letter or calls a signal type proven', () => {
  assert.ok(files.length > 50);
  const bad = files.flatMap((p) => readFileSync(p, 'utf8').split(/\r?\n/)
    .filter((l) => BANNED.test(l) && !/^\s*(\/\/|\/\*|\*|<!--)/.test(l))
    .map((l) => `${p.slice(root.length)}: ${l.trim().slice(0, 120)}`));
  assert.deepEqual(bad, []);
});
