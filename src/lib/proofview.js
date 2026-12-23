// One reading of GET /proof for every page that shows the record: the build writes the rows into the HTML (a bot that runs
// no script still reads real numbers) and the record page's script writes the same rows again when newer numbers arrive.
//
// A type passes when the API marks it tradeable, or when it carries swing_stats: then it passes for one direction over
// 7 to 30 days, and the row shows that direction's own figures instead of the blend.

const H = { "1h": "1 hour", "4h": "4 hours", "24h": "24 hours", "7d": "7 days", "14d": "14 days", "30d": "30 days" };
const WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve",
  "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty"];

export const word = (n) => WORDS[n] ?? String(n);
export const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
export const signedPct = (x) => (x == null ? "n/a" : (x < 0 ? "−" : "+") + Math.abs(x).toFixed(2) + "%");

export function rows(types) {
  return types.map((t) => {
    const swing = !t.tradeable && t.swing_stats ? t.swing_stats : null;
    const s = swing || t;
    const horizons = swing ? [swing.horizon] : (t.proven_horizons || []).length ? t.proven_horizons : [t.proven_horizon || t.horizon];
    const pass = Boolean(t.tradeable || swing);
    return {
      name: t.signal_type + (swing ? ", " + swing.direction : ""),
      n: s.n, win: s.win_rate, avg: s.avg_net_pct, excess: s.excess_pct, pass, horizons,
      status: pass ? "Passes, " + horizons.map((h) => H[h] || h).join(" and ").replace(/ hours and (\d+) hours$/, " and $1 hours") : "Does not pass",
    };
  }).sort((a, b) => Number(b.pass) - Number(a.pass) || b.n - a.n);
}

export function summary(types) {
  const r = rows(types);
  const pass = r.filter((x) => x.pass).length;
  return {
    types: r.length, pass, fail: r.length - pass,
    signals: types.reduce((a, t) => a + (t.n || 0), 0),
    at: Math.max(...types.map((t) => t.updated_at || 0)),
  };
}

const pct1 = (x) => (x == null ? "n/a" : (x * 100).toFixed(1) + "%");

/** Rows of the full record table, with the win rate drawn against the 50% line. */
export function fullRows(types) {
  return rows(types).map((r) => {
    const left = Math.min(98, Math.max(2, ((r.win ?? 0.5) * 100 - 25) * 2)).toFixed(1);
    return `<tr><th scope="row" data-st="${esc(r.status)}"${r.pass ? ' class="pass"' : ""}>${esc(r.name)}</th><td class="n">${r.n.toLocaleString("en-US")}</td>`
      + `<td class="wr"><div><span>${pct1(r.win)}</span><i aria-hidden="true"><b class="${r.pass ? "ok" : ""}" style="left:calc(${left}% - 5px)"></b></i></div></td>`
      + `<td class="n">${signedPct(r.avg)}</td><td class="n">${signedPct(r.excess)}</td><td class="st${r.pass ? " ok" : ""}">${esc(r.status)}</td></tr>`;
  }).join("");
}

const EN = { n: (v) => v.toLocaleString("en-US"), pct: pct1, signed: signedPct, status: (x) => x.status };

/** A few rows of each kind for the home page. `say` writes the same figures in another language. */
export function sampleRows(types, pass = 3, fail = 2, say = EN) {
  const r = rows(types);
  return [...r.filter((x) => x.pass).slice(0, pass), ...r.filter((x) => !x.pass).slice(0, fail)].map((x) =>
    `<tr><th scope="row" data-st="${esc(say.status(x))}"${x.pass ? ' class="pass"' : ""}>${esc(x.name)}</th><td class="n">${say.n(x.n)}</td><td class="n">${x.win == null ? "n/a" : say.pct(x.win)}</td>`
    + `<td class="n">${x.excess == null ? "n/a" : say.signed(x.excess)}</td><td class="st${x.pass ? " ok" : ""}">${esc(say.status(x))}</td></tr>`).join("");
}

export function when(epoch) {
  const d = new Date(epoch * 1000);
  const day = d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
  return `${day}, ${d.toISOString().slice(11, 16)} UTC`;
}
