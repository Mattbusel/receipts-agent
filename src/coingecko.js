// Coingecko API client. Keys come from the environment and never reach the evidence index (URLs are recorded without them).
// CG_PRO_API_KEY -> https://pro-api.coingecko.com (Analyst/Lite/Pro plans); CG_DEMO_API_KEY -> https://api.coingecko.com (Demo plan).

const NETWORK = "solana";

function endpoint() {
  if (process.env.CG_PRO_API_KEY) return { base: "https://pro-api.coingecko.com/api/v3", header: "x-cg-pro-api-key", key: process.env.CG_PRO_API_KEY };
  if (process.env.CG_DEMO_API_KEY) return { base: "https://api.coingecko.com/api/v3", header: "x-cg-demo-api-key", key: process.env.CG_DEMO_API_KEY };
  throw new Error("Set CG_PRO_API_KEY or CG_DEMO_API_KEY (see .env.example)");
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** GET a Coingecko path, record it as evidence, return { id, body }. Retries 429/5xx a few times. */
export async function cgGet(evidence, kind, path, params = {}) {
  const { base, header, key } = endpoint();
  const qs = new URLSearchParams(Object.entries(params).map(([k, v]) => [k, String(v)])).toString();
  const url = base + path + (qs ? "?" + qs : "");
  let lastErr;
  for (let attempt = 0; attempt < 4; attempt++) {
    const res = await fetch(url, { headers: { [header]: key, accept: "application/json" } });
    const text = await res.text();
    if (res.status === 429 || res.status >= 500) {
      lastErr = new Error(`Coingecko ${res.status} on ${path}`);
      await sleep(1500 * (attempt + 1));
      continue;
    }
    const id = evidence.add({ kind, source: "coingecko", method: "GET", url, params, status: res.status, text, fetchedAt: new Date().toISOString() });
    if (res.status !== 200) return { id, body: null, status: res.status };
    return { id, body: JSON.parse(text), status: 200 };
  }
  throw lastErr;
}

export const cg = {
  token: (ev, mint) => cgGet(ev, "cg.token", `/onchain/networks/${NETWORK}/tokens/${mint}`),
  tokenInfo: (ev, mint) => cgGet(ev, "cg.token_info", `/onchain/networks/${NETWORK}/tokens/${mint}/info`),
  topHolders: (ev, mint) => cgGet(ev, "cg.top_holders", `/onchain/networks/${NETWORK}/tokens/${mint}/top_holders`),
  tokenPools: (ev, mint) => cgGet(ev, "cg.token_pools", `/onchain/networks/${NETWORK}/tokens/${mint}/pools`, { page: 1 }),
  poolOhlcvDay: (ev, pool) => cgGet(ev, "cg.pool_ohlcv_day", `/onchain/networks/${NETWORK}/pools/${pool}/ohlcv/day`, { aggregate: 1, limit: 31, currency: "usd", token: "base" }),
  trendingPools: (ev) => cgGet(ev, "cg.trending_pools", `/onchain/networks/${NETWORK}/trending_pools`, { duration: "24h", page: 1 }),
  newPools: (ev) => cgGet(ev, "cg.new_pools", `/onchain/networks/${NETWORK}/new_pools`, { page: 1 }),
};
