// Grounding gate for LLM agents: check every number in a draft answer against a memo's signed facts.
// A model that writes "liquidity is $3.2M and the top 10 hold 65%" can call check_claims before replying and learn
// which figures are backed by evidence (and which evidence ids to cite) and which it made up.
const UNIT = { k: 1e3, K: 1e3, m: 1e6, M: 1e6, b: 1e9, B: 1e9 };

/** Numbers in free text, with $ / % / K/M/B handling. */
export function extractNumbers(text) {
  const out = [];
  const re = /(\$)?(-?\d[\d,]*(?:\.\d+)?)\s*(%|[kKmMbB](?![a-zA-Z]))?/g;
  let m;
  while ((m = re.exec(text))) {
    const raw = m[0].trim();
    let v = Number(m[2].replace(/,/g, ""));
    if (!Number.isFinite(v)) continue;
    // (rounded figures are accepted when the fact rounds to them at the precision written)
    const decimals = (m[2].split(".")[1] ?? "").length;
    let halfUnit = 0.5 * 10 ** -decimals; // precision the writer used: "$0.21" covers 0.205..0.215
    if (m[3] && UNIT[m[3]]) { v *= UNIT[m[3]]; halfUnit *= UNIT[m[3]]; }
    out.push({ text: raw, value: v, kind: m[3] === "%" ? "pct" : m[1] ? "usd" : "num", index: m.index, halfUnit });
  }
  return out;
}

const close = (a, b, rel) => (a === b) || (b !== 0 && Math.abs(a - b) / Math.abs(b) <= rel);

/** For each number: the facts it matches (within rounding), or unsupported. */
export function checkClaims(text, facts, { tolerance = 0.006 } = {}) {
  const numeric = facts.filter((f) => typeof f.value === "number");
  const results = extractNumbers(text).map((n) => {
    // years, dates and list counters are not claims about the token
    if (n.kind === "num" && Number.isInteger(n.value) && n.value >= 1900 && n.value <= 2100) return { ...n, status: "ignored" };
    if (n.kind === "num" && /\b(top|last|past|over|first)\s*$/i.test(text.slice(Math.max(0, n.index - 8), n.index))) return { ...n, status: "ignored" };
    const hits = numeric.filter((f) => {
      if (n.kind === "pct" && f.unit !== "pct") return false;
      if (n.kind === "usd" && f.unit !== "usd") return false;
      // sign-insensitive: "fell 28.7%" is the fact -28.70%
      const a = Math.abs(n.value), b = Math.abs(f.value);
      return close(a, b, tolerance) || Math.abs(a - b) <= n.halfUnit;
    });
    return hits.length
      ? { ...n, status: "supported", facts: hits.map((f) => ({ key: f.key, label: f.label, display: f.display, evidence: f.evidence })) }
      : { ...n, status: "unsupported" };
  });
  return {
    grounded: results.every((r) => r.status !== "unsupported"),
    supported: results.filter((r) => r.status === "supported").length,
    unsupported: results.filter((r) => r.status === "unsupported").map((r) => r.text),
    claims: results,
  };
}
