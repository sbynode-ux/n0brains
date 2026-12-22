// The three steps of the check page, counted the same way as page loads: /m/check-step/<step>.txt (src/lib/pagemark.js).
import { CHECK_STEPS } from "../../../lib/pagemark.js";

export function getStaticPaths() {
  return CHECK_STEPS.map((step) => ({ params: { step } }));
}

export function GET() {
  return new Response("ok\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
