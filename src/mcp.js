// Minimal MCP server over stdio (JSON-RPC 2.0, newline-delimited). Lets any MCP client (Claude Code, Cursor, Codex...)
// call the agent as a grounded tool: the model gets facts with evidence ids and a signed memo instead of guessing numbers.
import { createInterface } from "node:readline";
import { dueDiligence, recent, AGENT } from "./agent.js";
import { verifyMemo } from "./verify.js";
import { checkClaims } from "./claims.js";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const TOOLS = [
  {
    name: "due_diligence",
    description: "Investigate a Solana token by mint address with Coingecko onchain data and Solana RPC. Returns the verdict, findings and facts; every fact carries evidence ids (E01...) that point to stored, hashed API responses. Writes a memo signed with a post-quantum hybrid signature (qstate) and the agent's Solana key.",
    inputSchema: { type: "object", properties: { mint: { type: "string", description: "Solana token mint address" }, anchor: { type: "boolean", description: "Also anchor the memo digest on Solana (devnet by default)" } }, required: ["mint"] },
  },
  {
    name: "verify_memo",
    description: "Verify a memo folder: re-hash the evidence, recompute every fact and finding, re-render the memo, and check both signatures and any Solana anchor.",
    inputSchema: { type: "object", properties: { folder: { type: "string", description: "Memo folder name under memos/ (or a full path)" } }, required: ["folder"] },
  },
  {
    name: "check_claims",
    description: "Grounding gate: before you answer, pass your draft text and the memo folder. Every number in the draft is matched against the memo's signed facts; you get the evidence ids to cite for supported numbers and a list of unsupported numbers to remove or fix.",
    inputSchema: { type: "object", properties: { text: { type: "string" }, folder: { type: "string" } }, required: ["text", "folder"] },
  },
  {
    name: "recent_memos",
    description: "List the most recent signed memos with verdicts and digests.",
    inputSchema: { type: "object", properties: { limit: { type: "number" } } },
  },
];

const out = (msg) => process.stdout.write(JSON.stringify(msg) + "\n");
const text = (obj) => ({ content: [{ type: "text", text: typeof obj === "string" ? obj : JSON.stringify(obj, null, 1) }] });
const resolveFolder = (f, outDir) => (/[\\/]/.test(f) ? f : join(outDir, f));

export async function handle(req, { outDir = "memos" } = {}) {
  const { id, method, params } = req;
  if (method === "initialize") return { jsonrpc: "2.0", id, result: { protocolVersion: params?.protocolVersion ?? "2025-06-18", capabilities: { tools: {} }, serverInfo: { name: "receipts", version: AGENT.version } } };
  if (method === "tools/list") return { jsonrpc: "2.0", id, result: { tools: TOOLS } };
  if (method === "ping") return { jsonrpc: "2.0", id, result: {} };
  if (method === "tools/call") {
    const a = params?.arguments ?? {};
    try {
      if (params.name === "due_diligence") {
        const r = await dueDiligence(a.mint, { outDir, anchor: !!a.anchor, log: () => {} });
        const memo = JSON.parse(readFileSync(join(r.folder, "memo.json"), "utf8"));
        return { jsonrpc: "2.0", id, result: text({ verdict: r.verdict, memo_folder: r.folder, digest: r.digest, anchors: r.anchors, findings: memo.payload.findings, facts: memo.payload.facts.map((f) => ({ key: f.key, label: f.label, value: f.display, evidence: f.evidence })), evidence: memo.payload.evidence.map((e) => ({ id: e.id, source: e.source, request: `${e.method} ${e.url}`, sha256: e.sha256 })), note: "Cite evidence ids when you repeat a number. Data provided by CoinGecko." }) };
      }
      if (params.name === "verify_memo") return { jsonrpc: "2.0", id, result: text(await verifyMemo(resolveFolder(a.folder, outDir))) };
      if (params.name === "check_claims") {
        const memo = JSON.parse(readFileSync(join(resolveFolder(a.folder, outDir), "memo.json"), "utf8"));
        return { jsonrpc: "2.0", id, result: text(checkClaims(String(a.text ?? ""), memo.payload.facts)) };
      }
      if (params.name === "recent_memos") return { jsonrpc: "2.0", id, result: text(recent(outDir, a.limit ?? 10)) };
      return { jsonrpc: "2.0", id, error: { code: -32602, message: "unknown tool " + params.name } };
    } catch (e) {
      return { jsonrpc: "2.0", id, result: { ...text("error: " + e.message), isError: true } };
    }
  }
  if (id === undefined) return null; // notification
  return { jsonrpc: "2.0", id, error: { code: -32601, message: "method not found: " + method } };
}

export function serve(opts) {
  const rl = createInterface({ input: process.stdin });
  rl.on("line", async (line) => {
    if (!line.trim()) return;
    let req;
    try { req = JSON.parse(line); } catch { return out({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "parse error" } }); }
    const res = await handle(req, opts);
    if (res) out(res);
  });
}
