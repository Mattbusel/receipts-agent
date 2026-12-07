// The agent: investigate a Solana token, decide, sign, publish. `watch` runs it on its own over trending and new pools.
import { mkdirSync, writeFileSync, readFileSync, existsSync, readdirSync, appendFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { Evidence } from "./evidence.js";
import { cg } from "./coingecko.js";
import { sol } from "./solana.js";
import { computeFacts, FACTS_VERSION } from "./facts.js";
import { evaluate, DEFAULT_POLICY } from "./policy.js";
import { digestOf } from "./canon.js";
import { loadAgentKeys, signDigest } from "./sign.js";
import { renderMarkdown, renderHtml } from "./memo.js";
import { anchorDigest } from "./anchor.js";

export const AGENT = { name: "Receipts", version: "0.1.0", by: "Tensorust LLC", source: "https://github.com/Mattbusel/receipts-agent" };
const SKIP = new Set([
  "So11111111111111111111111111111111111111112", // wrapped SOL
  "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v", // USDC
  "Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB", // USDT
]);

const isMint = (s) => typeof s === "string" && /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(s);

/** Run due diligence on one mint and write the signed memo folder. Returns a summary object. */
export async function dueDiligence(mint, { outDir = "memos", anchor = false, log = console.error } = {}) {
  if (!isMint(mint)) throw new Error("not a Solana mint address: " + mint);
  const ev = new Evidence();
  log(`[receipts] ${mint}: Coingecko token, info, holders, pools`);
  const tok = await cg.token(ev, mint);
  await cg.tokenInfo(ev, mint);
  await cg.topHolders(ev, mint);
  const pools = await cg.tokenPools(ev, mint);
  const ps = (pools.body?.data ?? []).slice().sort((a, b) => Number(b.attributes.reserve_in_usd ?? 0) - Number(a.attributes.reserve_in_usd ?? 0));
  if (ps.length) {
    log(`[receipts] ${mint}: daily OHLCV of ${ps[0].attributes.name}`);
    await cg.poolOhlcvDay(ev, ps[0].attributes.address);
  }
  log(`[receipts] ${mint}: Solana mint account and largest token accounts`);
  await sol.mint(ev, mint);
  try {
    const lg = await sol.largest(ev, mint);
    if (lg.error) log(`[receipts] getTokenLargestAccounts refused by the RPC (${lg.error.message}); holder concentration comes from Coingecko only`);
  } catch (e) {
    log(`[receipts] getTokenLargestAccounts unavailable (${e.message}); set SOLANA_RPC_URL to a dedicated RPC for the on-chain holder cross-check`);
  }

  const facts = computeFacts(ev.items, ev.parsed());
  const { findings, verdict } = evaluate(facts, DEFAULT_POLICY);
  const generated_at = new Date().toISOString();
  const payload = {
    format: "receipts-memo/1",
    facts_version: FACTS_VERSION,
    agent: AGENT,
    subject: { chain: "solana", mint },
    generated_at,
    policy: DEFAULT_POLICY,
    evidence: ev.items,
    facts,
    findings,
    verdict,
  };
  const digest = digestOf(payload);
  const digestHex = digest.toString("hex");
  const keys = loadAgentKeys();
  const signatures = signDigest(keys, digest);
  const memo = { payload, digest_sha256: digestHex, signatures, anchors: [] };

  const sym = (tok.body?.data?.attributes?.symbol ?? "UNKNOWN").replace(/[^A-Za-z0-9]/g, "").slice(0, 12) || "TOKEN";
  const folder = resolve(outDir, `${sym}-${mint.slice(0, 6)}-${generated_at.replace(/[-:]/g, "").slice(0, 15)}`);
  mkdirSync(join(folder, "evidence"), { recursive: true });
  for (const it of ev.items) writeFileSync(join(folder, "evidence", `${it.id}.json`), ev.raw.get(it.id));
  if (anchor) {
    try {
      log(`[receipts] anchoring digest on Solana (${process.env.RECEIPTS_ANCHOR_CLUSTER || "devnet"})`);
      memo.anchors.push(await anchorDigest(keys, digestHex));
    } catch (e) {
      log(`[receipts] anchor failed: ${e.message}`);
    }
  }
  writeFileSync(join(folder, "memo.json"), JSON.stringify(memo, null, 1));
  writeFileSync(join(folder, "memo.md"), renderMarkdown(payload, signatures, digestHex));
  writeFileSync(join(folder, "memo.html"), renderHtml(payload, signatures, digestHex));
  writeIndex(outDir);
  return { mint, symbol: sym, verdict, findings: findings.length, high: findings.filter((x) => x.severity === "high").length, folder, digest: digestHex, anchors: memo.anchors, evidence: ev.items.length, facts: facts.length };
}

/** Candidate tokens from Coingecko's trending and new Solana pools. */
export async function discover() {
  const ev = new Evidence();
  const seen = [];
  for (const [label, call] of [["trending", cg.trendingPools], ["new", cg.newPools]]) {
    const r = await call(ev);
    for (const p of r.body?.data ?? []) {
      const id = p.relationships?.base_token?.data?.id ?? "";
      const m = id.replace(/^solana_/, "");
      if (isMint(m) && !SKIP.has(m) && !seen.find((x) => x.mint === m)) seen.push({ mint: m, pool: p.attributes.name, source: label, reserve_usd: Number(p.attributes.reserve_in_usd ?? 0) });
    }
  }
  return seen;
}

/** Autonomous loop: discover, investigate tokens not covered in the last 24h, publish signed memos, log every decision. */
export async function watch({ outDir = "memos", perCycle = 3, intervalMin = 30, cycles = Infinity, anchor = false, minReserveUsd = 5000, log = console.error } = {}) {
  mkdirSync(outDir, { recursive: true });
  const logFile = join(outDir, "agent-log.jsonl");
  for (let c = 0; c < cycles; c++) {
    const recent = recentMints(outDir, 24);
    const cands = (await discover()).filter((x) => !recent.has(x.mint));
    const picks = cands.filter((x) => x.reserve_usd >= minReserveUsd).slice(0, perCycle);
    for (const x of cands.filter((y) => !picks.includes(y))) appendFileSync(logFile, JSON.stringify({ at: new Date().toISOString(), mint: x.mint, pool: x.pool, source: x.source, decision: x.reserve_usd < minReserveUsd ? `skipped: pool liquidity $${Math.round(x.reserve_usd)} < $${minReserveUsd}` : "deferred: cycle budget used" }) + "\n");
    for (const x of picks) {
      try {
        const r = await dueDiligence(x.mint, { outDir, anchor, log });
        const line = { at: new Date().toISOString(), mint: x.mint, pool: x.pool, source: x.source, decision: "investigated", verdict: r.verdict, high_findings: r.high, memo: r.folder.split(/[\\/]/).slice(-1)[0], digest: r.digest, anchor: r.anchors[0]?.explorer ?? null };
        appendFileSync(logFile, JSON.stringify(line) + "\n");
        log(`[receipts] ${x.pool}: ${r.verdict} (${r.high} high) -> ${line.memo}`);
        await notify(`${r.verdict}: ${x.pool} (${x.mint}) - ${r.high} high-severity findings. Signed memo ${r.digest.slice(0, 16)}...`);
      } catch (e) {
        appendFileSync(logFile, JSON.stringify({ at: new Date().toISOString(), mint: x.mint, decision: "error", error: e.message }) + "\n");
        log(`[receipts] ${x.mint}: error ${e.message}`);
      }
    }
    if (c + 1 < cycles) await new Promise((r) => setTimeout(r, intervalMin * 60000));
  }
}

async function notify(text) {
  const hook = process.env.RECEIPTS_DISCORD_WEBHOOK;
  if (!hook) return;
  try {
    await fetch(hook, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ content: text }) });
  } catch { /* alerts are best effort */ }
}

function listMemos(outDir) {
  if (!existsSync(outDir)) return [];
  return readdirSync(outDir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && existsSync(join(outDir, d.name, "memo.json")))
    .map((d) => ({ dir: d.name, memo: JSON.parse(readFileSync(join(outDir, d.name, "memo.json"), "utf8")) }));
}

function recentMints(outDir, hours) {
  const cut = Date.now() - hours * 3600000;
  return new Set(listMemos(outDir).filter((m) => Date.parse(m.memo.payload.generated_at) > cut).map((m) => m.memo.payload.subject.mint));
}

export function recent(outDir = "memos", limit = 20) {
  return listMemos(outDir)
    .sort((a, b) => (a.memo.payload.generated_at < b.memo.payload.generated_at ? 1 : -1))
    .slice(0, limit)
    .map((m) => ({ folder: m.dir, mint: m.memo.payload.subject.mint, name: m.memo.payload.facts.find((f) => f.key === "cg.name")?.value ?? null, verdict: m.memo.payload.verdict, generated_at: m.memo.payload.generated_at, digest: m.memo.digest_sha256, anchor: m.memo.anchors[0]?.explorer ?? null }));
}

export function writeIndex(outDir = "memos") {
  const rows = recent(outDir, 500);
  writeFileSync(join(outDir, "index.json"), JSON.stringify(rows, null, 1));
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const color = (v) => (v === "HIGH RISK" ? "#b42318" : v === "CAUTION" ? "#b54708" : "#067647");
  const tr = rows.map((r) => `<tr><td>${esc(r.generated_at.slice(0, 16).replace("T", " "))}</td><td><a href="${esc(r.folder)}/memo.html">${esc(r.name ?? r.mint)}</a><br><span class="m">${esc(r.mint)}</span></td><td><b style="color:${color(r.verdict)}">${esc(r.verdict)}</b></td><td class="m">${esc(r.digest.slice(0, 16))}...</td><td>${r.anchor ? `<a href="${esc(r.anchor)}">Solana tx</a>` : ""}</td></tr>`).join("\n");
  writeFileSync(join(outDir, "index.html"), `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Receipts: signed due-diligence memos for Solana tokens</title>
<style>body{font:15px/1.5 system-ui,sans-serif;max-width:1000px;margin:24px auto;padding:0 16px;color:#101828}table{border-collapse:collapse;width:100%}td,th{border-bottom:1px solid #eaecf0;padding:6px 8px;text-align:left;vertical-align:top}.m{color:#475467;font-family:ui-monospace,Consolas,monospace;font-size:12px}</style></head><body>
<h1>Receipts</h1><p>A Solana due-diligence agent that shows its receipts. Every number in a memo cites the Coingecko or Solana RPC response it came from; the responses are stored and hashed, and each memo is signed with a post-quantum hybrid signature (<a href="https://github.com/Mattbusel/qstate">qstate</a>) and the agent's Solana key. Source: <a href="${AGENT.source}">${AGENT.source}</a></p>
<table><tr><th>Generated (UTC)</th><th>Token</th><th>Verdict</th><th>Digest</th><th>Anchor</th></tr>${tr}</table>
<p class="m">Market data provided by <a href="https://www.coingecko.com/en/api">CoinGecko</a>. Verdicts are data screens, not investment advice.</p></body></html>
`);
}
