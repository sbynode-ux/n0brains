// The site is in English. Until December 2026 it also had old copies of 14 pages under /tr, /es and /ru, which nobody was
// seen to read. Every one of those addresses forwards to the same page in English.
export const OLD_LANGS = ["tr", "es", "ru"];
export const OLD_PAGES = ["home", "about", "pricing", "proof", "check", "login", "signup", "contact", "podcast", "blog", "charts", "intel", "docs", "docs/quickstart"];

export const redirects = () => OLD_LANGS.flatMap((l) => [
  { from: l, to: "/" },
  ...OLD_PAGES.map((p) => ({ from: `${l}/${p}`, to: p === "home" ? "/" : `/${p}/` })),
]);
