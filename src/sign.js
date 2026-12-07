// Two signatures over every memo digest:
//  1. qstate hybrid post-quantum signature (ML-DSA + SLH-DSA, FIPS 204/205), from the qstate crate compiled to WASM.
//  2. Ed25519 by the agent's Solana keypair, so the memo's author is an ordinary Solana address.
// Keys: RECEIPTS_QSTATE_SEED (64 hex chars) and RECEIPTS_SOLANA_SECRET (base58, 64-byte secret key), else .agent/keys.json
// is created on first run (gitignored).
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { randomBytes, createPrivateKey, createPublicKey, sign as edSign, verify as edVerify } from "node:crypto";
import { dirname, resolve } from "node:path";
import bs58 from "bs58";
import * as q from "./qstate/qstate_notary_wasm.js";

export const QSTATE_CONTEXT = "receipts.memo.v1";
export const DEFAULT_SUITE = process.env.RECEIPTS_QSTATE_SUITE || "mldsa65+slh-sha2-128s";

let ready = false;
function wasm() {
  if (!ready) {
    q.initSync({ module: readFileSync(new URL("./qstate/qstate_notary_wasm_bg.wasm", import.meta.url)) });
    ready = true;
  }
  return q;
}

// ---------- Ed25519 via node:crypto (raw 32-byte seed <-> PKCS8 / SPKI DER)
const PKCS8_PREFIX = Buffer.from("302e020100300506032b657004220420", "hex");
const SPKI_PREFIX = Buffer.from("302a300506032b6570032100", "hex");
const edPriv = (seed32) => createPrivateKey({ key: Buffer.concat([PKCS8_PREFIX, seed32]), format: "der", type: "pkcs8" });
const edPub = (pub32) => createPublicKey({ key: Buffer.concat([SPKI_PREFIX, pub32]), format: "der", type: "spki" });
function edPublicFromSeed(seed32) {
  const der = createPublicKey(edPriv(seed32)).export({ format: "der", type: "spki" });
  return Buffer.from(der.subarray(der.length - 32));
}

export function loadAgentKeys(dir = process.cwd()) {
  let qseed = process.env.RECEIPTS_QSTATE_SEED;
  let solSecret = process.env.RECEIPTS_SOLANA_SECRET;
  const file = resolve(dir, ".agent", "keys.json");
  if ((!qseed || !solSecret) && existsSync(file)) {
    const k = JSON.parse(readFileSync(file, "utf8"));
    qseed ||= k.qstate_seed_hex;
    solSecret ||= k.solana_secret_b58;
  }
  if (!qseed || !solSecret) {
    const seed = randomBytes(32);
    const s32 = randomBytes(32);
    const pub = edPublicFromSeed(s32);
    qseed ||= seed.toString("hex");
    solSecret ||= bs58.encode(Buffer.concat([s32, pub]));
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, JSON.stringify({ qstate_seed_hex: qseed, solana_secret_b58: solSecret, note: "Agent keys. Keep private. Do not commit." }, null, 1));
  }
  const solRaw = Buffer.from(bs58.decode(solSecret));
  const s32 = solRaw.subarray(0, 32);
  const pub = edPublicFromSeed(s32);
  const w = wasm();
  const qpk = Buffer.from(w.public_key(Buffer.from(qseed, "hex"), DEFAULT_SUITE));
  return {
    qstate: { seed: Buffer.from(qseed, "hex"), suite: DEFAULT_SUITE, public_key: qpk, fingerprint: Buffer.from(w.fingerprint(qpk)).toString("hex") },
    solana: { seed: s32, secret64: Buffer.concat([s32, pub]), pubkey: bs58.encode(pub) },
  };
}

export function signDigest(keys, digest) {
  const w = wasm();
  const t0 = Date.now();
  const qsig = Buffer.from(w.sign(keys.qstate.seed, keys.qstate.suite, digest, Buffer.from(QSTATE_CONTEXT)));
  const qms = Date.now() - t0;
  const esig = edSign(null, digest, edPriv(keys.solana.seed));
  return {
    qstate: {
      library: "qstate 0.1.0 (crates.io), WASM build from github.com/Mattbusel/qstate-notary",
      suite: keys.qstate.suite,
      suite_name: w.suite_name(keys.qstate.suite),
      fips_context: QSTATE_CONTEXT,
      public_key_b64: keys.qstate.public_key.toString("base64"),
      fingerprint: keys.qstate.fingerprint,
      signature_b64: qsig.toString("base64"),
      sign_ms: qms,
    },
    solana_ed25519: { pubkey: keys.solana.pubkey, signature_b58: bs58.encode(esig) },
  };
}

/** Returns { qstate: bool, qstate_mask, solana: bool }. */
export function verifySignatures(sigs, digest) {
  const w = wasm();
  let mask = 0;
  try {
    mask = w.verify(Buffer.from(sigs.qstate.public_key_b64, "base64"), digest, Buffer.from(sigs.qstate.fips_context), Buffer.from(sigs.qstate.signature_b64, "base64"));
  } catch {
    mask = 0;
  }
  const fpOk = Buffer.from(w.fingerprint(Buffer.from(sigs.qstate.public_key_b64, "base64"))).toString("hex") === sigs.qstate.fingerprint;
  let solOk = false;
  try {
    solOk = edVerify(null, digest, edPub(Buffer.from(bs58.decode(sigs.solana_ed25519.pubkey))), Buffer.from(bs58.decode(sigs.solana_ed25519.signature_b58)));
  } catch {
    solOk = false;
  }
  return { qstate: mask === 3 && fpOk, qstate_mask: mask, solana: solOk };
}
