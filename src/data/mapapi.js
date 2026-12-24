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
  ["Is there a free liquidation heatmap API?", "Yes. A free n0brains key reads the liquidation map and the 7 day heatmap of BTC, ETH and SOL as JSON. No card is needed."],
  ["How many calls can I make?", "60 a minute with a free key, 600 with Pro."],
  ["Can my AI agent read it?", `Yes. Over MCP with the tool get_liquidation_map (Pro), or for ${call} a call in USDC without an account.`],
  ["Does it cover stocks?", "The S&P 500 map is free. Maps of other stocks and indices are part of Pro."],
];
