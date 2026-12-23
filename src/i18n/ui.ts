/* The site is written in English. Until December 2026 it also had Spanish, Turkish and Russian copies of 14 pages behind a
   dictionary; those are gone and each chosen language now has one entry page (src/i18n/entry). The shared page components
   still call these helpers, which give back the English they are handed. */
export type Locale = "en";
export const toLocale = (_: string | undefined | null): Locale => "en";
export const useTranslations = (_: Locale) => (en: string): string => en;
export const navHref = (pathname: string, _?: Locale): string => (/^\/home\/?$/.test(pathname) ? "/" : pathname);
