// Evidence recorder. Every API response the agent uses is kept byte-for-byte, hashed, and given an id (E01, E02...).
// Facts may only be computed from recorded evidence, so a verifier can recompute every number from the same bytes.
import { sha256hex } from "./canon.js";

export class Evidence {
  constructor() {
    this.items = []; // index entries (go into the signed payload)
    this.raw = new Map(); // id -> raw response text (stored next to the memo)
  }

  /** Record one response. `kind` says how facts.js should read it. Returns the evidence id. */
  add({ kind, source, method, url, params, status, text, fetchedAt }) {
    const id = "E" + String(this.items.length + 1).padStart(2, "0");
    const bytes = Buffer.from(text, "utf8");
    this.items.push({
      id,
      kind,
      source,
      method,
      url,
      params: params ?? null,
      http_status: status,
      fetched_at: fetchedAt,
      bytes: bytes.length,
      sha256: sha256hex(bytes),
    });
    this.raw.set(id, text);
    return id;
  }

  /** Parsed body for every item, keyed by id. */
  parsed() {
    const out = {};
    for (const it of this.items) out[it.id] = JSON.parse(this.raw.get(it.id));
    return out;
  }
}

/** Rebuild an Evidence-like view from a saved memo (index + raw files) for verification. */
export function evidenceFromSaved(index, rawById) {
  const ev = new Evidence();
  ev.items = index.map((x) => ({ ...x }));
  for (const it of index) ev.raw.set(it.id, rawById[it.id]);
  return ev;
}
