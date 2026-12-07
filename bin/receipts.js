#!/usr/bin/env node
// Receipts CLI.
//   receipts dd <mint> [--anchor] [--out memos]      investigate one token, write a signed memo
//   receipts watch [--cycles N] [--per-cycle 3] [--interval 30] [--anchor] [--min-reserve 5000]
//   receipts verify <memo-folder> [--no-anchors]     verify a memo without trusting the agent
//   receipts check <memo-folder> "<draft text>"       grounding gate: which numbers in a draft are backed by the memo
//   receipts discover                                 list candidate tokens from trending/new pools
//   receipts whoami                                   print the agent's Solana address and qstate key fingerprint
//   receipts mcp                                      run the MCP server on stdio
import { parseArgs } from "node:util";
import { existsSync, readFileSync } from "node:fs";

// .env support without a dependency
if (existsSync(".env")) for (const l of readFileSync(".env", "utf8").split(/\r?\n/)) { const m = l.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/); if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, ""); }

const { dueDiligence, watch, discover, writeIndex } = await import("../src/agent.js");
const { verifyMemo } = await import("../src/verify.js");
const { loadAgentKeys } = await import("../src/sign.js");

const { values: o, positionals: [cmd, arg] } = parseArgs({
  allowPositionals: true,
  options: { anchor: { type: "boolean" }, out: { type: "string", default: "memos" }, cycles: { type: "string" }, "per-cycle": { type: "string", default: "3" }, interval: { type: "string", default: "30" }, "min-reserve": { type: "string", default: "5000" }, "no-anchors": { type: "boolean" }, json: { type: "boolean" } },
});

if (cmd === "dd") {
  const r = await dueDiligence(arg, { outDir: o.out, anchor: o.anchor });
  console.log(JSON.stringify(r, null, 1));
} else if (cmd === "watch") {
  await watch({ outDir: o.out, anchor: o.anchor, cycles: o.cycles ? Number(o.cycles) : Infinity, perCycle: Number(o["per-cycle"]), intervalMin: Number(o.interval), minReserveUsd: Number(o["min-reserve"]) });
} else if (cmd === "verify") {
  const r = await verifyMemo(arg, { checkAnchors: !o["no-anchors"] });
  if (o.json) console.log(JSON.stringify(r, null, 1));
  else {
    for (const c of r.checks) console.log(`${c.pass ? "PASS" : "FAIL"}  ${c.name}${c.detail ? `  (${c.detail})` : ""}`);
    console.log(r.valid ? `\nVALID memo ${r.digest} (verdict: ${r.verdict})` : "\nINVALID memo");
  }
  process.exitCode = r.valid ? 0 : 1;
} else if (cmd === "check") {
  const { checkClaims } = await import("../src/claims.js");
  const memo = JSON.parse(readFileSync(arg + "/memo.json", "utf8"));
  const r = checkClaims(process.argv.slice(4).filter((x) => !x.startsWith("--")).join(" "), memo.payload.facts);
  for (const c of r.claims) console.log(`${c.status.toUpperCase().padEnd(11)} ${c.text}${c.facts ? "  = " + c.facts.map((f) => `${f.label} ${f.display} ${f.evidence.map((e) => "[" + e + "]").join("")}`).join(" | ") : ""}`);
  console.log(r.grounded ? "\nGROUNDED: every number is backed by the memo's evidence" : `\nNOT GROUNDED: ${r.unsupported.join(", ")} not found in the memo's facts`);
  process.exitCode = r.grounded ? 0 : 2;
} else if (cmd === "discover") {
  console.log(JSON.stringify(await discover(), null, 1));
} else if (cmd === "index") {
  writeIndex(o.out);
} else if (cmd === "whoami") {
  const k = loadAgentKeys();
  console.log(JSON.stringify({ solana_address: k.solana.pubkey, qstate_suite: k.qstate.suite, qstate_fingerprint: k.qstate.fingerprint }, null, 1));
} else if (cmd === "mcp") {
  const { serve } = await import("../src/mcp.js");
  serve({ outDir: o.out });
} else {
  console.log(readFileSync(new URL(import.meta.url), "utf8").split("\n").slice(1, 9).map((l) => l.replace(/^\/\/ ?/, "")).join("\n"));
}
