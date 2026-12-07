// Verify a memo folder without trusting the agent:
//  1. every evidence file hashes to the value in the signed index,
//  2. facts recomputed from those bytes equal the signed facts (no invented or edited numbers),
//  3. findings and verdict recomputed from the facts and the signed policy equal the signed ones,
//  4. memo.md and memo.html re-render byte-identically from the payload,
//  5. the digest matches and both signatures (qstate post-quantum hybrid, Solana Ed25519) verify,
//  6. optional: each Solana anchor transaction carries the digest and was signed by the memo's Solana key.
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { canonical, digestOf, sha256hex } from "./canon.js";
import { computeFacts, FACTS_VERSION } from "./facts.js";
import { evaluate } from "./policy.js";
import { verifySignatures } from "./sign.js";
import { renderMarkdown, renderHtml } from "./memo.js";
import { checkAnchor } from "./anchor.js";

export async function verifyMemo(folder, { checkAnchors = true } = {}) {
  const checks = [];
  const ok = (name, pass, detail = "") => checks.push({ name, pass: !!pass, detail });
  const memo = JSON.parse(readFileSync(join(folder, "memo.json"), "utf8"));
  const { payload, signatures } = memo;

  // 1. evidence bytes
  const bodies = {};
  let evOk = true;
  for (const e of payload.evidence) {
    const p = join(folder, "evidence", `${e.id}.json`);
    if (!existsSync(p)) { evOk = false; ok(`evidence ${e.id} present`, false, p); continue; }
    const raw = readFileSync(p);
    const h = sha256hex(raw);
    if (h !== e.sha256) { evOk = false; ok(`evidence ${e.id} hash`, false, `${h} != ${e.sha256}`); }
    bodies[e.id] = JSON.parse(raw.toString("utf8"));
  }
  ok("evidence files match their signed SHA-256 hashes", evOk, `${payload.evidence.length} responses`);

  // 2. facts (computed by the same facts algorithm version the memo was made with)
  ok(`facts algorithm version ${payload.facts_version} is supported`, payload.facts_version === FACTS_VERSION, `this verifier: ${FACTS_VERSION}`);
  const facts = computeFacts(payload.evidence, bodies);
  const factsOk = canonical(facts) === canonical(payload.facts);
  let factDetail = `${facts.length} facts`;
  if (!factsOk) {
    const want = Object.fromEntries(facts.map((f) => [f.key, f]));
    const bad = payload.facts.filter((f) => canonical(want[f.key]) !== canonical(f)).map((f) => `${f.key}: memo says ${JSON.stringify(f.value)}, evidence gives ${JSON.stringify(want[f.key]?.value)}`);
    factDetail = bad.slice(0, 5).join("; ") || "fact list differs";
  }
  ok("every fact recomputes from the evidence", factsOk, factDetail);

  // 3. findings + verdict
  const ev = evaluate(payload.facts, payload.policy);
  ok("findings and verdict follow from the facts and the signed policy", canonical(ev.findings) === canonical(payload.findings) && ev.verdict === payload.verdict, payload.verdict);

  // 4. human-readable files
  const digest = digestOf(payload);
  const digestHex = digest.toString("hex");
  if (existsSync(join(folder, "memo.md"))) ok("memo.md is exactly what the payload renders to", readFileSync(join(folder, "memo.md"), "utf8") === renderMarkdown(payload, signatures, digestHex));
  if (existsSync(join(folder, "memo.html"))) ok("memo.html is exactly what the payload renders to", readFileSync(join(folder, "memo.html"), "utf8") === renderHtml(payload, signatures, digestHex));

  // 5. digest + signatures
  ok("digest = SHA-256 of the canonical payload", digestHex === memo.digest_sha256, digestHex);
  const s = verifySignatures(signatures, digest);
  ok(`post-quantum signature (${signatures.qstate.suite_name}, qstate) verifies`, s.qstate, `mask ${s.qstate_mask}, key ${signatures.qstate.fingerprint.slice(0, 16)}...`);
  ok("Solana Ed25519 signature verifies", s.solana, signatures.solana_ed25519.pubkey);

  // 6. anchors
  if (checkAnchors) {
    for (const a of memo.anchors ?? []) {
      try {
        const r = await checkAnchor(a, digestHex, signatures.solana_ed25519.pubkey);
        ok(`Solana ${a.cluster} anchor carries the digest and the agent's signature`, r.ok, `${a.signature.slice(0, 20)}... slot ${r.slot ?? "?"}`);
      } catch (e) {
        ok(`Solana ${a.cluster} anchor`, false, e.message);
      }
    }
  }
  return { valid: checks.every((c) => c.pass), digest: digestHex, verdict: payload.verdict, checks };
}
