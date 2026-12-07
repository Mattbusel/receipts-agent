// Offline tests: a real signed memo verifies, and every kind of tampering is caught.
import { test } from "node:test";
import assert from "node:assert/strict";
import { cpSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { verifyMemo } from "../src/verify.js";
import { canonical } from "../src/canon.js";
import { computeFacts } from "../src/facts.js";
import { evaluate, DEFAULT_POLICY } from "../src/policy.js";

const FIXTURE = fileURLToPath(new URL("./fixtures/jup-memo", import.meta.url));
const copy = () => {
  const d = mkdtempSync(join(tmpdir(), "receipts-"));
  cpSync(FIXTURE, d, { recursive: true });
  return d;
};
const failed = (r) => r.checks.filter((c) => !c.pass).map((c) => c.name);

test("a real memo verifies end to end", async () => {
  const r = await verifyMemo(copy(), { checkAnchors: false });
  assert.equal(r.valid, true, JSON.stringify(failed(r)));
});

test("editing a number in memo.json is caught (facts, digest and signatures)", async () => {
  const d = copy();
  const m = JSON.parse(readFileSync(join(d, "memo.json"), "utf8"));
  const f = m.payload.facts.find((x) => x.key === "cg.top10_pct");
  f.value = 12.5;
  f.display = "12.50%";
  writeFileSync(join(d, "memo.json"), JSON.stringify(m, null, 1));
  const r = await verifyMemo(d, { checkAnchors: false });
  assert.equal(r.valid, false);
  assert.ok(failed(r).includes("every fact recomputes from the evidence"));
  assert.ok(failed(r).includes("digest = SHA-256 of the canonical payload"));
});

test("editing a stored API response is caught by its hash", async () => {
  const d = copy();
  const p = join(d, "evidence", "E02.json");
  writeFileSync(p, readFileSync(p, "utf8").replace('"top_10":"', '"top_10":"1'));
  const r = await verifyMemo(d, { checkAnchors: false });
  assert.equal(r.valid, false);
  assert.ok(failed(r).includes("evidence files match their signed SHA-256 hashes"));
});

test("editing the human-readable memo is caught", async () => {
  const d = copy();
  const p = join(d, "memo.md");
  writeFileSync(p, readFileSync(p, "utf8").replace("CAUTION", "NO RED FLAGS FOUND"));
  const r = await verifyMemo(d, { checkAnchors: false });
  assert.equal(r.valid, false);
  assert.deepEqual(failed(r), ["memo.md is exactly what the payload renders to"]);
});

test("a softened verdict with a valid-looking payload is caught", async () => {
  const d = copy();
  const m = JSON.parse(readFileSync(join(d, "memo.json"), "utf8"));
  m.payload.findings = [];
  m.payload.verdict = "NO RED FLAGS FOUND";
  writeFileSync(join(d, "memo.json"), JSON.stringify(m, null, 1));
  const r = await verifyMemo(d, { checkAnchors: false });
  assert.ok(failed(r).includes("findings and verdict follow from the facts and the signed policy"));
});

test("facts are a pure function of the evidence", () => {
  const m = JSON.parse(readFileSync(join(FIXTURE, "memo.json"), "utf8"));
  const bodies = Object.fromEntries(m.payload.evidence.map((e) => [e.id, JSON.parse(readFileSync(join(FIXTURE, "evidence", e.id + ".json"), "utf8"))]));
  const a = computeFacts(m.payload.evidence, bodies);
  const b = computeFacts(m.payload.evidence, bodies);
  assert.equal(canonical(a), canonical(b));
  assert.equal(canonical(a), canonical(m.payload.facts));
});

test("policy flags a live mint authority as high risk", () => {
  const facts = [{ key: "rpc.mint_authority", label: "Mint authority", value: "Abc", unit: "text", display: "Abc", evidence: ["E01"], how: "" }];
  const r = evaluate(facts, DEFAULT_POLICY);
  assert.equal(r.verdict, "HIGH RISK");
});
