// Which MCP tools a free key can call. Mirrors FREE_MCP_TOOLS in the API; test/agent-pages.test.js checks this list against the
// tools the server really lists. A tool the server adds later shows up on its own in the "New" row until it is placed here.
export const TOOL_GROUPS = [
  {"group": "Decide", "free": ["check_trade"], "pro": ["get_actionable_signals", "get_market_brief", "get_state", "get_state_brief", "rank_trades", "get_trade_plan"]},
  {"group": "Position and levels", "free": ["get_long_short", "get_levels", "get_price", "get_prices", "get_market_opens"], "pro": ["get_positioning", "get_liquidation_map", "get_indicators", "get_options"]},
  {"group": "Market context", "free": ["get_market_regime", "get_trend_reading", "get_macro", "get_economic_calendar"], "pro": ["get_event_outlook", "get_liquidity_map", "get_cross_asset_flows", "get_rotation", "get_market_analogs", "get_correlation", "get_macro_aligned_signals"]},
  {"group": "Attention and scam checks", "free": [], "pro": ["get_trust", "get_manipulation", "get_narrative", "get_sentiment", "get_mindshare", "get_mindshare_coin", "find_similar_signals"]},
  {"group": "Signal feed", "free": ["list_signals", "get_signal", "get_signals_since"], "pro": ["get_signal_with_context"]},
  {"group": "Record", "free": ["get_proof", "get_performance", "get_asset_class_proof", "get_check_history"], "pro": ["get_discovery", "get_anti_predictive_cells"]},
  {"group": "Trade journal", "free": [], "pro": ["log_trade", "amend_trade", "close_trade", "void_trade", "get_journal"]},
  {"group": "Help", "free": ["get_playbook", "get_checkable_assets", "get_usage", "health"], "pro": []},
];
export const FREE_TOOLS = TOOL_GROUPS.flatMap((g) => g.free);
export const PRO_TOOLS = TOOL_GROUPS.flatMap((g) => g.pro);
