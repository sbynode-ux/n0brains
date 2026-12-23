// One short entry page per language: same design, prices and live figures as the English home, only the words differ.
// A new language is one more file here and one more line below; the page, the menu, hreflang and the redirects follow.
import pt from "./pt.js";
import es from "./es.js";
import tr from "./tr.js";
import zh from "./zh-hant.js";

export const ENTRIES = [pt, es, tr, zh];
export const EN = { slug: "", lang: "en", code: "EN", name: "English" };
export const LANGS = [EN, ...ENTRIES];
export const hrefOf = (l) => (l.slug ? `/${l.slug}/` : "/");

// The pages that lived under /tr, /es and /ru until December 2026. What only introduced the site goes to the entry page of
// that language; a working page goes to the same page in English. Russian has no entry page, so it goes to English.
export const OLD_LANGS = ["tr", "es", "ru"];
export const OLD_PAGES = { home: "", about: "", pricing: "", proof: "", check: "/check/", login: "/login/", signup: "/signup/",
  contact: "/contact/", podcast: "/podcast/", blog: "/blog/", charts: "/charts/", intel: "/intel/", docs: "/docs/", "docs/quickstart": "/docs/quickstart/" };

export function redirects() {
  const out = [{ from: "ru", to: "/" }];
  for (const l of OLD_LANGS) for (const [page, to] of Object.entries(OLD_PAGES)) {
    const intro = l === "ru" ? (page === "home" ? "/" : `/${page}/`) : `/${l}/`;
    out.push({ from: `${l}/${page}`, to: to || intro });
  }
  return out;
}

/** Numbers, percentages, dollars and times written the way the language writes them. */
export function formats(locale) {
  const n = (v, d = 0) => v.toLocaleString(locale, { minimumFractionDigits: d, maximumFractionDigits: d });
  const p = (v, d = 1, sign = false) => v.toLocaleString(locale, { style: "percent", minimumFractionDigits: d, maximumFractionDigits: d, signDisplay: sign ? "exceptZero" : "auto" }).replace("-", "−");
  const usd = (v) => v.toLocaleString(locale, { style: "currency", currency: "USD", minimumFractionDigits: Number.isInteger(v) ? 0 : 2, maximumFractionDigits: 4 });
  const day = (epoch) => new Date(epoch * 1000).toLocaleDateString(locale, { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
  const when = (epoch) => `${day(epoch)}, ${new Date(epoch * 1000).toISOString().slice(11, 16)} UTC`;
  return { n, p, usd, day, when };
}
