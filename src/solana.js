// Solana JSON-RPC reads recorded as evidence. Default RPC is the public mainnet endpoint; set SOLANA_RPC_URL for your own.
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export const rpcUrl = () => process.env.SOLANA_RPC_URL || "https://api.mainnet-beta.solana.com";

/** Strip API keys from RPC URLs before they go into the evidence index (e.g. ?api-key=...). */
export function publicRpcLabel(url) {
  try {
    const u = new URL(url);
    for (const k of [...u.searchParams.keys()]) if (/key|token|secret/i.test(k)) u.searchParams.set(k, "REDACTED");
    return u.toString();
  } catch {
    return "custom-rpc";
  }
}

export async function rpcCall(evidence, kind, method, params) {
  const url = rpcUrl();
  const body = JSON.stringify({ jsonrpc: "2.0", id: 1, method, params });
  let lastErr;
  for (let attempt = 0; attempt < 5; attempt++) {
    const res = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body });
    const text = await res.text();
    if (res.status === 429 || res.status >= 500) {
      lastErr = new Error(`Solana RPC ${res.status} on ${method}`);
      await sleep(1200 * (attempt + 1));
      continue;
    }
    const id = evidence.add({ kind, source: "solana-rpc", method: "POST " + method, url: publicRpcLabel(url), params, status: res.status, text, fetchedAt: new Date().toISOString() });
    const j = JSON.parse(text);
    if (j.error) return { id, result: null, error: j.error };
    return { id, result: j.result };
  }
  throw lastErr;
}

export const sol = {
  mint: (ev, mint) => rpcCall(ev, "rpc.mint", "getAccountInfo", [mint, { encoding: "jsonParsed", commitment: "finalized" }]),
  largest: (ev, mint) => rpcCall(ev, "rpc.largest", "getTokenLargestAccounts", [mint, { commitment: "finalized" }]),
};
