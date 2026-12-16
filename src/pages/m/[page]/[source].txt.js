// One tiny static file for every page group x source class that src/lib/pagemark.js can name: /m/<page>/<source>.txt.
// The file says nothing; the request for it is the count (see src/components/PageMark.astro).
import { PAGES, SOURCES } from "../../../lib/pagemark.js";

export function getStaticPaths() {
  return PAGES.flatMap((page) => SOURCES.map((source) => ({ params: { page, source } })));
}

export function GET() {
  return new Response("ok\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
