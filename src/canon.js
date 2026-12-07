// Canonical JSON (sorted keys, no whitespace) and hashing helpers.
// The memo digest is sha256(canonical(payload)); anyone can recompute it from memo.json.
import { createHash } from "node:crypto";

export function canonical(value) {
  if (value === null || typeof value !== "object") {
    if (typeof value === "number" && !Number.isFinite(value)) throw new Error("non-finite number in payload");
    return JSON.stringify(value);
  }
  if (Array.isArray(value)) return "[" + value.map(canonical).join(",") + "]";
  const keys = Object.keys(value).filter((k) => value[k] !== undefined).sort();
  return "{" + keys.map((k) => JSON.stringify(k) + ":" + canonical(value[k])).join(",") + "}";
}

export const sha256 = (data) => createHash("sha256").update(data).digest();
export const sha256hex = (data) => sha256(data).toString("hex");
export const digestOf = (payload) => sha256(Buffer.from(canonical(payload), "utf8"));
