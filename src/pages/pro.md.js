// The Pro page as plain Markdown, from the same data.
import { live } from "../lib/live.js";
import { TOOL_GROUPS } from "../data/tools.js";
import { PRO, ANSWERS, ANSWERS_AT, CHANGES } from "../data/pro.js";

export async function GET() {
  const f = await live();
  const has = new Set(f.tools.value);
  const groups = TOOL_GROUPS.map((g) => ({ ...g, pro: g.pro.filter((t) => has.has(t) && PRO[t]) })).filter((g) => g.pro.length);
  const count = groups.reduce((n, g) => n + g.pro.length, 0);
  const body = `# n0brains Pro: what it adds

$39.99 a month, cancel any time. ${count} tools on top of the free ones, signals without the 15 minute wait, unlimited trade checks. It reads the market and cannot place an order. Page for people: https://n0brains.com/pro/

## The same question on Pro and on Free

Real answers, shortened, read ${ANSWERS_AT}. They show what comes back, not what to trade.

| Question | Pro | Free | Tool |
|---|---|---|---|
${ANSWERS.map((a) => `| ${a.ask} | ${a.pro} | ${a.free ?? "No answer"} | \`${a.tool}\` |`).join("\n")}

## What else changes

| | Free | Pro |
|---|---|---|
${CHANGES.map((c) => `| ${c.what} | ${c.free} | ${c.pro} |`).join("\n")}

## Every Pro tool

One call is the price from a wallet (x402, USDC on Base) without an account.
${groups.map((g) => `\n### ${g.group}\n\n${g.pro.map((t) => `- ${PRO[t].ask} \`${t}\`${PRO[t].rest ? ` (GET ${PRO[t].rest})` : ""}: ${PRO[t].get}. One call: ${(PRO[t].call && f.price(PRO[t].call)) || "Pro only"}.`).join("\n")}`).join("\n")}

## Pro or free?

Pro fits someone who checks more than three trades a day, wants to see crowding before joining it, runs an agent that has to react by itself, or buys small tokens and wants the contract looked at. Free is enough for a check now and then, prices, levels, market mood and the public record.

## For an agent

- A Pro tool on a free key: MCP error -32001. A Pro address: HTTP 403, code FEATURE_REQUIRES_PRO.
- A person buys the subscription at https://n0brains.com/pro/. The key stays the same.
- Without a person: pay per call, https://api.n0brains.com/.well-known/x402.json

Some signal types lose, and the public record shows which: https://n0brains.com/proof/. Analytical content, not financial advice.
`;
  return new Response(body, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
