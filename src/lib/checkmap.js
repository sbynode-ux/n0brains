// Pure arithmetic of the check page's price map: which levels are drawn, where, and what stays outside. No DOM here, so
// test/checkmap.test.js can run it.

/** The liquidation price of an isolated position, the engine's own approximation: 100/leverage percent against the entry. */
export function liquidation(entry, side, leverage) {
  if (!(entry > 0) || !(leverage > 1)) return null;
  return entry * (1 - (side === "bullish" ? 1 : -1) / leverage);
}

/** The ordinary move over the horizon in percent; the server gives the one-day figure. */
export function ordinaryMove(dailyPct, hours) {
  if (!(dailyPct > 0)) return null;
  return dailyPct * Math.sqrt((hours > 0 ? hours : 24) / 24);
}

/** Push labels apart to at least `gap`, inside 0..height, keeping their order. */
export function spread(levels, height, gap) {
  const ls = [...levels].sort((a, b) => a.y - b.y);
  ls.forEach((l) => { l.t = l.y; });
  for (let k = 0; k < 60; k++) {
    for (let i = 1; i < ls.length; i++) {
      const d = ls[i].t - ls[i - 1].t;
      if (d < gap - 0.01) { const m = (gap - d) / 2; ls[i - 1].t -= m; ls[i].t += m; }
    }
    if (ls.length) {
      ls[0].t = Math.max(gap / 2, ls[0].t);
      ls[ls.length - 1].t = Math.min(height - gap / 2, ls[ls.length - 1].t);
    }
  }
  return ls;
}

/**
 * d: a /check answer. Returns { yours, market, band, far } in pixels from the top.
 * `far` holds what would squeeze the map flat: the liquidation price beyond two ordinary moves, clusters beyond one.
 */
export function layout(d, height = 236, gap = 19) {
  const entry = Number(d.entry);
  if (!(entry > 0)) return null;
  const pct = (p) => (p / entry - 1) * 100;
  const move = ordinaryMove(Number(d.realized_daily_vol_pct), Number(d.horizon_hours));
  const t = d.terrain || {};
  const has = (z) => z && Number(z.price) > 0;
  const yours = [{ key: "entry", price: entry }];
  if (Number(d.target) > 0) yours.push({ key: "target", price: Number(d.target) });
  if (Number(d.stop) > 0) yours.push({ key: "stop", price: Number(d.stop) });
  const market = [];
  if (has(t.nearest_resistance)) market.push({ key: "resistance", price: Number(t.nearest_resistance.price) });
  if (has(t.nearest_support)) market.push({ key: "support", price: Number(t.nearest_support.price) });
  const far = { liquidation: null, clusters: [] };
  const liq = liquidation(entry, d.side, Number(d.leverage));
  if (liq != null) {
    if (move && Math.abs(pct(liq)) > 2 * move) far.liquidation = { price: liq, pct: pct(liq) };
    else yours.push({ key: "liquidation", price: liq });
  }
  for (const z of [t.nearest_liq_above, t.nearest_liq_below]) {
    if (!has(z)) continue;
    const c = { key: "cluster", price: Number(z.price) };
    if (move && Math.abs(pct(c.price)) <= move) market.push(c); else far.clusters.push({ price: c.price, pct: pct(c.price) });
  }
  const all = [...yours, ...market].map((l) => pct(l.price)).concat(move ? [move, -move] : []);
  let hi = Math.max(...all), lo = Math.min(...all);
  if (hi - lo < 0.2) { hi += 0.5; lo -= 0.5; }
  const pad = (hi - lo) * 0.06;
  hi += pad; lo -= pad;
  const y = (r) => ((hi - r) / (hi - lo)) * height;
  for (const l of [...yours, ...market]) { l.pct = pct(l.price); l.y = y(l.pct); }
  return { height, move, yours: spread(yours, height, gap), market: spread(market, height, gap),
    band: move ? { top: y(move), height: y(-move) - y(move) } : null, far };
}

/** What the page shows against and for a trade: the engine's own lines, without the ones whose claim is not supported. */
const HIDDEN = new Set(["proven_edge"]);
export function reasons(d) {
  const against = (d.flags || []).filter((f) => !HIDDEN.has(f.check))
    .map((f) => ({ check: f.check, severity: f.severity || "medium", note: f.note, changes: f.falsifier || null }));
  const seen = new Set(against.map((f) => f.check));
  for (const c of (d.viability && d.viability.caps) || []) {
    // a missing stop is already said under "Not checked"
    if (c.constraint === "stop_missing" || seen.has(c.constraint)) continue;
    against.push({ check: c.constraint, severity: "high", note: c.binding, changes: c.falsifier || null });
  }
  return { against, favor: (d.supports || []).filter((s) => !HIDDEN.has(s.check)).map((s) => ({ check: s.check, note: s.note })) };
}

export function price(p) {
  const n = Number(p);
  if (n >= 10000) return Math.round(n).toLocaleString("en-US");
  if (n >= 1000) return n.toLocaleString("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  if (n >= 1) return n.toFixed(2);
  return String(Number(n.toPrecision(4)));
}

export function signed(x) {
  const r = Math.abs(x).toFixed(1);
  return (r === "0.0" ? "" : x > 0 ? "+" : "−") + r + "%";
}

/** The costs of the trade as the server counts them, one line per market. A part it does not know stays null and is said. */
export function costLines(d) {
  const c = d.costs || {};
  return ["spot", "futures"].filter((k) => c[k]).map((kind) => {
    const l = c[kind], parts = [{ name: "fee", pct: l.fee_round_trip_pct ?? null }, { name: "slippage", pct: l.slippage_round_trip_pct ?? null }];
    if ("funding_over_horizon_pct" in l) parts.push({ name: "funding", pct: l.funding_over_horizon_pct ?? null });
    return { kind, total: l.total_pct ?? null, parts };
  });
}
