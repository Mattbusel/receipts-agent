// Memo rendering. Markdown and HTML are both pure functions of the signed payload: the verifier re-renders and compares,
// so the human-readable text cannot drift from the signed facts.
import { factMap } from "./facts.js";

const cite = (f) => (f ? f.evidence.map((e) => `[${e}]`).join("") : "");
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

/** One-paragraph summary; every figure carries its evidence ids. */
export function summary(payload) {
  const f = factMap(payload.facts);
  const s = (k) => (f[k] ? `${f[k].display} ${cite(f[k])}` : null);
  const parts = [];
  const name = f["cg.name"]?.value ?? payload.subject.mint;
  if (f["cg.price_usd"]) parts.push(`${name} trades at ${s("cg.price_usd")}`);
  if (f["cg.total_reserve_usd"]) parts.push(`with ${s("cg.total_reserve_usd")} of DEX liquidity`);
  if (f["cg.volume_24h_usd"]) parts.push(`and ${s("cg.volume_24h_usd")} of 24h volume`);
  let out = parts.length ? parts.join(" ") + "." : `${name}.`;
  if (f["cg.fdv_usd"]) out += ` FDV is ${s("cg.fdv_usd")}${f["calc.liquidity_to_fdv_pct"] ? `, so liquidity covers ${s("calc.liquidity_to_fdv_pct")} of it` : ""}.`;
  if (f["cg.top10_pct"]) out += ` The top 10${f["cg.holders_count"] ? ` of ${s("cg.holders_count")} holders` : " holders"} own ${s("cg.top10_pct")} of supply.`;
  if (f["rpc.mint_authority"]) out += ` On-chain, the mint authority is ${s("rpc.mint_authority")} and the freeze authority is ${s("rpc.freeze_authority")}.`;
  if (f["calc.return_window_pct"]) out += ` Over the last ${f["calc.ohlcv_days"].value} daily closes the price moved ${s("calc.return_window_pct")} with a max drawdown of ${s("calc.max_drawdown_pct")}.`;
  return out;
}

export function renderMarkdown(payload, sigs, digestHex) {
  const f = factMap(payload.facts);
  const L = [];
  const title = f["cg.name"]?.value ?? payload.subject.mint;
  L.push(`# Due-diligence memo: ${title}`);
  L.push("");
  L.push(`Mint \`${payload.subject.mint}\` on Solana. Generated ${payload.generated_at} by ${payload.agent.name} ${payload.agent.version}.`);
  L.push("");
  L.push(`**Verdict: ${payload.verdict}** (policy \`${payload.policy.version}\`; this is a data screen, not investment advice).`);
  L.push("");
  L.push(summary(payload));
  L.push("");
  L.push("## Findings");
  L.push("");
  if (!payload.findings.length) L.push("No policy rule fired.");
  for (const x of payload.findings) {
    const refs = x.facts.map((k) => `${f[k].label}: ${f[k].display} ${cite(f[k])}`).join("; ");
    L.push(`- **${x.severity.toUpperCase()}** ${x.title}${refs ? ` (${refs})` : ""}`);
  }
  L.push("");
  L.push("## Facts");
  L.push("");
  L.push("| Fact | Value | Evidence | How it is computed |");
  L.push("|---|---|---|---|");
  for (const x of payload.facts) L.push(`| ${x.label} | ${String(x.display).replace(/\|/g, "\\|")} | ${cite(x)} | ${x.how.replace(/\|/g, "\\|")} |`);
  L.push("");
  L.push("## Evidence");
  L.push("");
  L.push("Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.");
  L.push("");
  L.push("| Id | Source | Request | Fetched (UTC) | SHA-256 |");
  L.push("|---|---|---|---|---|");
  for (const e of payload.evidence) L.push(`| ${e.id} | ${e.source} | ${e.method} ${e.source === "coingecko" ? e.url.replace(/^https:\/\/[^/]+\/api\/v3/, "") : e.url} | ${e.fetched_at} | \`${e.sha256.slice(0, 16)}...\` |`);
  L.push("");
  L.push("## Signatures");
  L.push("");
  L.push(`- Payload digest (SHA-256 of canonical JSON): \`${digestHex}\``);
  L.push(`- Post-quantum: ${sigs.qstate.suite_name} via qstate, key fingerprint \`${sigs.qstate.fingerprint}\`, FIPS context \`${sigs.qstate.fips_context}\``);
  L.push(`- Solana Ed25519: agent address \`${sigs.solana_ed25519.pubkey}\``);
  L.push("");
  L.push("Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.");
  L.push("");
  L.push("Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.");
  L.push("");
  return L.join("\n");
}

export function renderHtml(payload, sigs, digestHex) {
  const f = factMap(payload.facts);
  const title = f["cg.name"]?.value ?? payload.subject.mint;
  const color = payload.verdict === "HIGH RISK" ? "#b42318" : payload.verdict === "CAUTION" ? "#b54708" : "#067647";
  const link = (t) => esc(t).replace(/\[(E\d+)\]/g, '<a href="#$1">[$1]</a>');
  const rows = payload.facts.map((x) => `<tr><td>${esc(x.label)}</td><td><b>${esc(x.display)}</b></td><td>${x.evidence.map((e) => `<a href="#${e}">${e}</a>`).join(" ")}</td><td class="m">${esc(x.how)}</td></tr>`).join("\n");
  const fnd = payload.findings.length ? payload.findings.map((x) => `<li><span class="sev ${x.severity}">${x.severity.toUpperCase()}</span> ${esc(x.title)} <span class="m">${x.facts.map((k) => `${esc(f[k].label)}: ${esc(f[k].display)} ${f[k].evidence.map((e) => `<a href="#${e}">[${e}]</a>`).join("")}`).join("; ")}</span></li>`).join("\n") : "<li>No policy rule fired.</li>";
  const evs = payload.evidence.map((e) => `<tr id="${e.id}"><td>${e.id}</td><td>${esc(e.source)}</td><td class="m">${esc(e.method)} ${esc(e.url)}</td><td>${esc(e.fetched_at)}</td><td class="m"><a href="evidence/${e.id}.json">${e.sha256.slice(0, 16)}...</a></td></tr>`).join("\n");
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Receipts memo: ${esc(title)}</title>
<style>body{font:15px/1.5 system-ui,-apple-system,Segoe UI,sans-serif;max-width:1000px;margin:24px auto;padding:0 16px;color:#101828}
table{border-collapse:collapse;width:100%;font-size:13px}td,th{border-bottom:1px solid #eaecf0;padding:6px 8px;text-align:left;vertical-align:top}
.m{color:#475467;font-family:ui-monospace,Consolas,monospace;font-size:12px;word-break:break-all}.v{display:inline-block;padding:4px 10px;border-radius:6px;color:#fff;background:${color};font-weight:700}
.sev{font-weight:700;font-size:12px;padding:1px 6px;border-radius:4px;color:#fff}.high{background:#b42318}.medium{background:#b54708}.low,.info{background:#475467}
li{margin:6px 0}footer{margin-top:32px;color:#475467;font-size:13px}</style></head><body>
<p><a href="../index.html">All memos</a></p>
<h1>${esc(title)}</h1>
<p class="m">${esc(payload.subject.mint)} &middot; Solana &middot; ${esc(payload.generated_at)}</p>
<p><span class="v">${esc(payload.verdict)}</span> <span class="m">policy ${esc(payload.policy.version)}; a data screen, not investment advice</span></p>
<p>${link(summary(payload))}</p>
<h2>Findings</h2><ul>${fnd}</ul>
<h2>Facts</h2><table><tr><th>Fact</th><th>Value</th><th>Evidence</th><th>How</th></tr>${rows}</table>
<h2>Evidence</h2><p>Each response is stored byte-for-byte and hashed into the signed payload.</p>
<table><tr><th>Id</th><th>Source</th><th>Request</th><th>Fetched (UTC)</th><th>SHA-256</th></tr>${evs}</table>
<h2>Signatures</h2>
<p class="m">digest ${digestHex}<br>${esc(sigs.qstate.suite_name)} (qstate) fingerprint ${esc(sigs.qstate.fingerprint)}<br>Solana Ed25519 signer ${esc(sigs.solana_ed25519.pubkey)}</p>
<p>Files: <a href="memo.json">memo.json</a> (payload + signatures) &middot; <a href="memo.md">memo.md</a></p>
<footer>Market data provided by <a href="https://www.coingecko.com/en/api">CoinGecko</a>. On-chain state read from Solana mainnet. Built by Tensorust with <a href="https://github.com/Mattbusel/qstate">qstate</a>.</footer>
</body></html>
`;
}
