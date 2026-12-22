// Figures the pages quote, read once per build from our own public API. Each part falls back to the committed snapshot on
// its own when it cannot be read or does not look right, so a slow API can never empty a page or stop a deploy. Every
// part carries the time it was read, and the pages print that time.
import snapshot from "../data/live-snapshot.json";
import { isTypes } from "./recordshape.js";

const API = "https://api.n0brains.com";

async function json(path, init) {
  const r = await fetch(API + path, { ...init, signal: AbortSignal.timeout(12000) });
  if (!r.ok) throw new Error(`${path} answered ${r.status}`);
  const text = await r.text();
  // The MCP endpoint answers as an event stream.
  const line = text.startsWith("{") ? text : (text.split(/\r?\n/).find((l) => l.startsWith("data: ")) || "").slice(6);
  return JSON.parse(line);
}

async function part(name, read, ok) {
  try {
    const value = await read();
    if (!ok(value)) throw new Error("unexpected shape");
    return { value, at: Math.floor(Date.now() / 1000), live: true };
  } catch (e) {
    console.warn(`[live] ${name}: ${e.message}; using the snapshot of ${new Date(snapshot.at * 1000).toISOString()}`);
    return { value: snapshot[name], at: snapshot.at, live: false };
  }
}

export const isPrices = (v) => Array.isArray(v) && v.length >= 5 && v.every((e) => /^\/x402\//.test(e.path) && /^\$\d+(\.\d+)?$/.test(e.price));
export const isTools = (v) => Array.isArray(v) && v.length >= 20 && v.every((n) => /^[a-z_]+$/.test(n));

let once;
export function live() {
  once ??= (async () => {
    const [types, prices, assets, tools] = await Promise.all([
      part("types", async () => (await json("/proof")).types, isTypes),
      part("prices", async () => (await json("/.well-known/x402.json")).endpoints
        .map((e) => ({ path: e.resource.slice(e.resource.indexOf("/x402/")), price: e.price })), isPrices),
      part("assets", async () => (await json("/check/assets")).count, (v) => Number.isInteger(v) && v > 50),
      part("tools", async () => (await json("/mcp/", {
        method: "POST",
        headers: { "content-type": "application/json", accept: "application/json, text/event-stream" },
        body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list" }),
      })).result.tools.map((t) => t.name), isTools),
    ]);
    const price = (key) => prices.value.find((e) => e.path.split("/")[2] === key)?.price ?? "";
    const low = prices.value.map((e) => e.price).sort((a, b) => Number(a.slice(1)) - Number(b.slice(1)))[0];
    return { types, prices, assets, tools, price, low };
  })();
  return once;
}
