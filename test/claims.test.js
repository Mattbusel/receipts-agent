import { test } from "node:test";
import assert from "node:assert/strict";
import { checkClaims, extractNumbers } from "../src/claims.js";

const facts = [
  { key: "cg.price_usd", label: "Price", value: 0.2139, unit: "usd", display: "$0.2139", evidence: ["E01"] },
  { key: "cg.total_reserve_usd", label: "DEX liquidity", value: 3172000.5, unit: "usd", display: "$3.17M", evidence: ["E01"] },
  { key: "cg.top10_pct", label: "Top 10 share", value: 64.68, unit: "pct", display: "64.68%", evidence: ["E02"] },
  { key: "cg.holders_count", label: "Holders", value: 825001, unit: "count", display: "825,001", evidence: ["E02"] },
];

test("extracts $, %, K/M/B and plain numbers", () => {
  const n = extractNumbers("price $0.21, liquidity $3.17M, 64.7% held, 825,001 holders, FDV $1.5B");
  assert.deepEqual(n.map((x) => [x.kind, x.value]), [["usd", 0.21], ["usd", 3170000], ["pct", 64.7], ["num", 825001], ["usd", 1.5e9]]);
});

test("numbers backed by facts are supported and carry evidence ids", () => {
  const r = checkClaims("JUP trades at $0.2139 with $3.17M of liquidity; the top 10 hold 64.7% across 825,001 holders.", facts);
  assert.equal(r.grounded, true);
  assert.equal(r.supported, 4);
  assert.deepEqual(r.claims.find((c) => c.text === "$3.17M").facts[0].evidence, ["E01"]);
});

test("an invented number is reported as unsupported", () => {
  const r = checkClaims("Liquidity is $3.17M and FDV is $2.5B.", facts);
  assert.equal(r.grounded, false);
  assert.deepEqual(r.unsupported, ["$2.5B"]);
});

test("a percentage does not match a dollar fact with the same digits", () => {
  const r = checkClaims("It moved 0.2139% today.", facts);
  assert.deepEqual(r.unsupported, ["0.2139%"]);
});
