// What we say about another company's product stands in one place, with the day it was read and where. Read it again before
// changing the day (test/map-api.test.js goes red when it is older than 120 days).
export const COINGLASS = {
  read: "24 Dec 2026", readAt: "2026-12-24", plan: "Professional", monthly: "$879", annual: "$699", endpoints: "168",
  sources: [
    ["plans and prices", "https://docs.coinglass.com/reference/plans-and-permissions"],
    ["liquidation map", "https://docs.coinglass.com/reference/liquidation-map"],
    ["heatmap", "https://docs.coinglass.com/reference/liquidation-heatmap"],
    ["MCP", "https://docs.coinglass.com/reference/mcp-service"],
  ],
};
export const FAQ = (call) => [
  ["Can I try it before I pay for a month?", `Yes. One map costs ${call} in USDC and needs no account. You see the full answer of the coin you ask for.`],
  ["How many calls can I make?", "2,000 a day with Pro, 20,000 a day with Data ($99 a month). Both allow 600 a minute."],
  ["Can my AI agent read it?", `Yes. Over MCP with the tool get_liquidation_map (Pro), or for ${call} a call in USDC without an account.`],
  ["Does it cover stocks?", "Yes. Stocks, indices, metals and oil that trade on Hyperliquid are part of Pro too."],
];
