// Does an answer of GET /proof look like the record? Shared by the build and the browser.
export const isTypes = (v) => Array.isArray(v) && v.length >= 5 && v.every((t) => t.signal_type && Number.isFinite(t.n));
