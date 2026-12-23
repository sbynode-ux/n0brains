// Cookieless page-load marks.
//
// The site had no way to tell where a visitor came from: no analytics, and the Cloudflare plan gives neither the referrer
// nor the query string. On each page load the layout asks for one tiny static file whose NAME says which page group was
// opened and which kind of site linked here: /m/<page>/<source>.txt. The daily reach scoreboard counts those names at the
// edge. Nothing is stored in the browser, nothing is sent anywhere else, and the name holds no person, address or id:
// both parts come from the two short fixed lists below.
//
// The lists are the whole vocabulary. src/pages/m/[page]/[source].txt.js builds one file for every pair, so a mark that
// this module can produce always exists.

export const PAGES = ["home", "check", "signup", "login", "pricing", "proof", "docs", "intel", "blog", "signals", "charts",
  "podcast", "account", "dashboard", "status", "agents", "data", "pro", "other"];

export const SOURCES = ["direct", "internal", "google", "bing", "search", "chatgpt", "claude", "perplexity", "gemini", "ai",
  "x", "telegram", "bluesky", "youtube", "instagram", "reddit", "github", "app", "ads", "campaign", "other"];

const LOCALES = ["pt", "es", "tr", "zh-hant"];
const PAGE_OF = { "": "home", home: "home", "liquidation-heatmap": "charts" };

/** "/tr/" -> "home". The locale prefix is dropped: the mark says which page, not which language. */
export function pageGroup(pathname) {
  const parts = String(pathname || "/").split("?")[0].split("/").filter(Boolean);
  if (parts.length && LOCALES.includes(parts[0])) parts.shift();
  const first = (parts[0] || "").toLowerCase().replace(/\.html$/, "");
  const page = PAGE_OF[first] ?? first;
  return PAGES.includes(page) ? page : "other";
}

const is = (host, ...domains) => domains.some((d) => host === d || host.endsWith("." + d));

function fromTag(tag) {
  if (tag === "site") return "internal";                       // the site's own banners
  if (/telegram|^tg$/.test(tag)) return "telegram";
  if (/twitter|^x$|^x\.com$|^t\.co$/.test(tag)) return "x";
  if (/bluesky|bsky/.test(tag)) return "bluesky";
  if (/youtube|^yt$/.test(tag)) return "youtube";
  if (/instagram|^ig$/.test(tag)) return "instagram";
  if (/reddit/.test(tag)) return "reddit";
  if (/github/.test(tag)) return "github";
  if (/chatgpt|openai/.test(tag)) return "chatgpt";
  if (/claude|anthropic/.test(tag)) return "claude";
  if (/perplexity/.test(tag)) return "perplexity";
  if (/gemini/.test(tag)) return "gemini";
  if (/google/.test(tag)) return "google";
  if (/bing/.test(tag)) return "bing";
  if (/mobile_app|^app$/.test(tag)) return "app";
  return "campaign";                                           // a tag we did not name: still a tagged link
}

function fromHost(host) {
  if (is(host, "gemini.google.com")) return "gemini";
  if (/(^|\.)google\.[a-z.]+$/.test(host)) return "google";
  if (is(host, "bing.com")) return "bing";
  if (is(host, "duckduckgo.com", "yandex.com", "yandex.ru", "yandex.com.tr", "baidu.com", "yahoo.com", "brave.com", "ecosia.org",
    "startpage.com", "kagi.com", "qwant.com")) return "search";
  if (is(host, "chatgpt.com", "openai.com")) return "chatgpt";
  if (is(host, "claude.ai")) return "claude";
  if (is(host, "perplexity.ai")) return "perplexity";
  if (is(host, "copilot.microsoft.com", "you.com", "phind.com", "poe.com", "grok.com", "deepseek.com", "mistral.ai")) return "ai";
  if (is(host, "t.co", "twitter.com", "x.com")) return "x";
  if (is(host, "t.me", "telegram.org", "telegram.me")) return "telegram";
  if (is(host, "bsky.app", "bsky.social")) return "bluesky";
  if (is(host, "youtube.com", "youtu.be")) return "youtube";
  if (is(host, "instagram.com")) return "instagram";
  if (is(host, "reddit.com")) return "reddit";
  if (is(host, "github.com")) return "github";
  return "other";
}

/** Which kind of site sent this page load. A tag on the link wins over the referrer: apps such as Telegram send none. */
export function sourceClass(search, referrer, host) {
  let q;
  try { q = new URLSearchParams(search || ""); } catch (_) { q = new URLSearchParams(""); }
  const medium = (q.get("utm_medium") || "").toLowerCase();
  if (q.get("gclid") || ["cpc", "ppc", "paid", "paidsearch"].includes(medium)) return "ads";
  const tag = (q.get("utm_source") || "").trim().toLowerCase();
  if (tag) return fromTag(tag);
  const ref = String(referrer || "");
  if (!ref) return "direct";
  if (ref.startsWith("android-app://")) return /telegram/.test(ref) ? "telegram" : "app";
  let from;
  try { from = new URL(ref).hostname.toLowerCase(); } catch (_) { return "other"; }
  const here = String(host || "").toLowerCase().replace(/^www\./, "");
  if (here && is(from, here)) return "internal";
  return fromHost(from);
}

export function markPath(pathname, search, referrer, host) {
  return "/m/" + pageGroup(pathname) + "/" + sourceClass(search, referrer, host) + ".txt";
}

// The check page's three steps: an example result opened by a touch, a check sent, its result shown. Same rules as a page
// load (no cookie, no storage, no id). The name says the step only, never the trade. The dash in "check-step" keeps these
// out of the page-load count, whose page names are plain letters.
export const CHECK_STEPS = ["example", "submit", "result"];

export function stepPath(step) {
  return CHECK_STEPS.includes(step) ? "/m/check-step/" + step + ".txt" : null;
}
