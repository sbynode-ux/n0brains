// What Pro opens, in the words of the question each part answers. The page (/pro), its text twin (/pro.md) and the agent
// guide are built from this one list; test/pro-area.test.js checks it against the tools a free key cannot call.
//   ask: the question, get: what comes back, rest: the REST address, call: the pay-per-call name when one exists
export const PRO = {
  get_actionable_signals: { ask: "Is there a signal worth looking at now?", get: "Signals that pass the engine's own test, with no 15 minute wait", rest: "/signals", call: "signals" },
  get_market_brief: { ask: "What do I need to know this morning?", get: "Risk mood, liquidity, big events in the next 72 hours and what the engine reads, in one call" },
  get_state: { ask: "How does this coin stand right now?", get: "Price, direction of the readings, nearest levels, liquidation target and economic mood together", rest: "/state/{coin}" },
  get_state_brief: { ask: "Can you explain that in plain words?", get: "A written summary of the coin you can quote", rest: "/state/{coin}/brief" },
  get_trade_plan: { ask: "What would a plan for this coin look like?", get: "Direction, entry, target, stop and warnings. When the readings disagree it says so and gives no plan", rest: "/plan/{coin}", call: "plan" },
  rank_trades: { ask: "Which of these coins has the clearer setup?", get: "Plans for several coins side by side", rest: "/rank", call: "rank" },

  get_positioning: { ask: "Who is crowded, and on which side?", get: "Funding, buyers against sellers, order book, open interest, options and large traders, each with its own reading", rest: "/positioning/{coin}", call: "positioning" },
  get_liquidation_map: { ask: "Where would traders be forced out?", get: "Price zones where long and short positions get liquidated, for every coin", rest: "/liquidation-map/{coin}", call: "liquidation-map" },
  get_indicators: { ask: "What do the chart indicators say?", get: "RSI, MACD, moving averages, Stochastic and Fibonacci levels, daily and weekly", rest: "/indicators/{coin}" },
  get_options: { ask: "What are options traders afraid of?", get: "Implied volatility, the price of downside cover and put to call ratio, for BTC and ETH", rest: "/options/{coin}" },

  get_event_outlook: { ask: "What is coming, and what did it do last time?", get: "Scheduled releases and earnings, with the measured market reaction to earlier ones where enough were recorded", rest: "/event-outlook", call: "event-outlook" },
  get_liquidity_map: { ask: "Is money entering or leaving?", get: "Central bank liquidity, stablecoin supply, open interest, liquidations and net buying", rest: "/liquidity", call: "liquidity" },
  get_cross_asset_flows: { ask: "Is money going to crypto or elsewhere?", get: "Crypto against stocks, metals and indices, plus what funds report", rest: "/flows", call: "flows" },
  get_rotation: { ask: "Are altcoins gaining on Bitcoin?", get: "How many altcoins beat BTC this week, and which lead", rest: "/rotation", call: "rotation" },
  get_market_analogs: { ask: "When did the market last look like this?", get: "The most similar past days and what stocks and BTC did after them", rest: "/analogs", call: "analogs" },
  get_correlation: { ask: "Is this coin just following Bitcoin?", get: "How closely it moves with BTC and ETH, and which coins it moves with", rest: "/correlation/{coin}", call: "correlation" },
  get_macro_aligned_signals: { ask: "Which signals agree with the economy?", get: "Only the signals that point the same way as the economic reading" },

  get_trust: { ask: "Is this token a scam?", get: "Contract check: can it be sold, can more be minted, who holds it, sell tax. Without a readable contract it gives no score", rest: "/trust/{coin}" },
  get_manipulation: { ask: "Is somebody pumping this coin?", get: "Signs of a coordinated pump, fake engagement and forced liquidations", rest: "/manipulation/{coin}" },
  get_narrative: { ask: "Is the story growing or fading?", get: "Signal strength over 1, 4 and 24 hours", rest: "/narrative/{coin}" },
  get_sentiment: { ask: "What is the mood on this coin?", get: "Which way our selected sources lean, and whether they are talking more", rest: "/sentiment/{coin}" },
  get_mindshare: { ask: "Which coins are getting attention?", get: "Each coin's share of mentions, and whether it is rising", rest: "/mindshare" },
  get_mindshare_coin: { ask: "Is this coin getting attention?", get: "Its share, rank and change", rest: "/mindshare/{coin}" },
  find_similar_signals: { ask: "Have we seen this before?", get: "Past signals closest in meaning to your question", rest: "/signals/similar" },

  get_signal_with_context: { ask: "What surrounds this signal?", get: "The signal, nearby price levels and the economic reading in one answer" },
  get_discovery: { ask: "Which signal combinations are being tested?", get: "Combinations measured against later prices, with the ones that failed", rest: "/discovery", call: "discovery" },
  get_anti_predictive_cells: { ask: "Which signals should I ignore?", get: "Signal types that have been wrong too often to trust" },

  log_trade: { ask: "Can it remember my trade?", get: "Saves your entry with the market conditions at that moment" },
  amend_trade: { ask: "I moved my stop. Can it note that?", get: "Changes stop, target, size or reason of an open trade" },
  close_trade: { ask: "How did that trade go?", get: "Result, worst point and best point, measured from real prices" },
  void_trade: { ask: "I logged that by mistake.", get: "Takes the trade out of your figures" },
  get_journal: { ask: "How am I doing?", get: "Open trades with current result, and closed trades with theirs" },
};

// Real answers of our own API, shortened, read at the time given. "none" means a free key gets nothing on this question.
export const ANSWERS_AT = "23 Dec 2026, 00:37 to 00:55 UTC";
export const ANSWERS = [
  { ask: "Who is crowded on BTC?", pro: "Sellers led the last two hours by 24%. Within 1% of the price, $5.2M waits to sell against $2.7M to buy. Funding is ordinary. All together: leaning bearish.", free: "The long and short ratio", tool: "get_positioning" },
  { ask: "Is the UNI token safe to touch?", pro: "It can be sold and has no sell tax. New tokens can be minted, and the creator and owner wallets hold 26%.", free: null, tool: "get_trust" },
  { ask: "What followed days like today?", pro: "Of the 12 most similar days, BTC was higher five days later after 8. The middle result was +0.8%. Small sample, not a forecast.", free: null, tool: "get_market_analogs" },
  { ask: "Which coin is suddenly being talked about?", pro: "AVAX went from 0.3% to 2.0% of all mentions, the last six hours against the six before.", free: null, tool: "get_mindshare" },
  { ask: "Is money entering crypto?", pro: "Stablecoin supply shrank by $1.4B in seven days, while net buying was $136M in 24 hours.", free: "Risk-on or risk-off only", tool: "get_liquidity_map" },
  { ask: "Is there a plan for SOL?", pro: "No. The readings do not agree on a direction, so no entry, target or stop is given.", free: null, tool: "get_trade_plan" },
];

// What changes besides the tools.
export const CHANGES = [
  { what: "Signals", free: "15 minutes late, limited detail", pro: "The moment they are made, with every source named" },
  { what: "Trade checks", free: "3 a day", pro: "Unlimited" },
  { what: "Requests", free: "60 a minute", pro: "600 a minute" },
  { what: "Liquidation maps", free: "From 29 December 2026: BTC, ETH and SOL, last 7 days", pro: "Every coin, up to 180 days back" },
  { what: "Support and resistance", free: "From 29 December 2026: BTC and ETH", pro: "Every coin" },
  { what: "Push to your own system", free: "No", pro: "WebSocket and webhooks" },
  { what: "Trade journal", free: "No", pro: "Yes, measured with real prices" },
  { what: "Support", free: "Community", pro: "Email" },
];
