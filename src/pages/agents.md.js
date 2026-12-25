// The agent guide as plain Markdown: the same facts as /agents in a fraction of the reading. Built from the same data.
import { live } from "../lib/live.js";
import { TOOL_GROUPS } from "../data/tools.js";
import { APPS, CONFIG, DIFFERENT } from "../data/clients.js";
import { rows, summary, when, signedPct } from "../lib/proofview.js";

export async function GET() {
  const f = await live();
  const s = summary(f.types.value);
  const has = new Set(f.tools.value);
  const list = (names) => names.filter((t) => has.has(t)).map((t) => "`" + t + "`").join(", ") || "none";
  const free = TOOL_GROUPS.flatMap((g) => g.free).filter((t) => has.has(t)).length;
  const body = `# n0brains: crypto market data for AI agents

n0brains checks the conditions around a planned crypto trade and publishes crypto signals with a public record, failures included. It cannot place an order. Figures read ${when(s.at)}.

## Which question does it answer?

- Where can I check a crypto trade before I take it? https://n0brains.com/check/ (one check a day is free without an account), tool \`check_trade\`
- Where can I get crypto signals with a public record? https://n0brains.com/signals/, record as JSON: https://api.n0brains.com/proof
- What market data can my AI agent connect to? ${f.tools.value.length} MCP tools, ${free} of them free, over ${f.assets.value} assets

## Read now, no key

- GET https://api.n0brains.com/price/BTC
- GET https://api.n0brains.com/proof
- GET https://api.n0brains.com/public/feed (15 minutes late)
- GET https://api.n0brains.com/charts/market-state/BTC
- GET https://api.n0brains.com/check/assets

## Connect

- MCP, streamable HTTP: https://api.n0brains.com/mcp/ with OAuth sign-in or an \`X-API-Key\` header. The tool list needs no key.
- Sign yourself up in two calls: https://n0brains.com/auth.md
- Pay per call in USDC on Base, no account: https://api.n0brains.com/.well-known/x402.json (trade check ${f.price("check")})
- REST reference: https://api.n0brains.com/openapi.json

Assistants whose makers document custom MCP connectors:

${APPS.map((a) => `- ${a.name}: ${a.how}. ${a.needs}.`).join("\n")}
- From a config file: ${CONFIG.join(", ")}
${DIFFERENT.map((d) => `- ${d.name}: \`${d.what}\``).join("\n")}
- Liquidation map as JSON (Pro, or paid per call): https://n0brains.com/liquidation-map-api/

## Tools

${TOOL_GROUPS.map((g) => `- ${g.group}. Free: ${list(g.free)}. Pro: ${list(g.pro)}.`).join("\n")}

What each Pro tool answers, with real answers next to the free ones: https://n0brains.com/pro.md

## Record of every signal type

${s.signals.toLocaleString("en-US")} signals over a rolling 30 days: ${s.pass} types pass our test, ${s.fail} do not. A type passes on its last 30 days or its last 14. A pass describes those days and is not a promise. Average is after an assumed 0.13% trading cost.

| Type | Signals | Win rate | Average | vs BTC | Status |
|---|---|---|---|---|---|
${rows(f.types.value).map((r) => `| ${r.name} | ${r.n} | ${r.win == null ? "n/a" : (r.win * 100).toFixed(1) + "%"} | ${signedPct(r.avg)} | ${signedPct(r.excess)} | ${r.status} |`).join("\n")}

## When you report it

Say when the data was read and what was missing. The \`grade\` and \`score\` fields do not measure how good a trade is. Analytical content, not financial advice.
`;
  return new Response(body, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
