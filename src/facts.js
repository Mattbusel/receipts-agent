// Facts: every number in a memo, computed only from recorded evidence.
// computeFacts() is a pure function of (evidence index, parsed bodies). The verifier calls it again on the saved bytes and
// requires an exact match, so a memo cannot contain a number that the evidence does not produce.

export const FACTS_VERSION = "receipts-facts/1";

const num = (x) => (x === null || x === undefined || x === "" ? null : Number(x));
const round = (x, d) => (x === null || !Number.isFinite(x) ? null : Number(x.toFixed(d)));

function fmtUsd(x) {
  if (x === null) return "n/a";
  const a = Math.abs(x);
  if (a >= 1e9) return "$" + (x / 1e9).toFixed(2) + "B";
  if (a >= 1e6) return "$" + (x / 1e6).toFixed(2) + "M";
  if (a >= 1e3) return "$" + (x / 1e3).toFixed(1) + "K";
  if (a >= 1) return "$" + x.toFixed(2);
  if (a === 0) return "$0";
  return "$" + x.toPrecision(4);
}
const fmtPct = (x) => (x === null ? "n/a" : x.toFixed(2) + "%");
const fmtNum = (x) => (x === null ? "n/a" : x.toLocaleString("en-US", { maximumFractionDigits: 2 }));

function display(value, unit) {
  if (value === null || value === undefined) return "n/a";
  if (unit === "usd") return fmtUsd(value);
  if (unit === "pct") return fmtPct(value);
  if (unit === "days") return value.toFixed(1) + " days";
  if (unit === "count" || unit === "tokens") return fmtNum(value);
  if (unit === "ratio") return value.toFixed(2) + "x";
  if (unit === "score") return value.toFixed(1) + "/100";
  return String(value);
}

/** Build the fact list. `index` = evidence index entries, `bodies` = { id: parsed JSON }. */
export function computeFacts(index, bodies) {
  const facts = [];
  const add = (key, label, value, unit, evidence, how) => facts.push({ key, label, value, unit, display: display(value, unit), evidence, how });
  const byKind = (k) => index.filter((e) => e.kind === k && e.http_status === 200);
  const one = (k) => byKind(k)[0];

  // ---------------- Coingecko token (price, FDV, liquidity, volume)
  const tok = one("cg.token");
  let cgSupply = null, cgDecimals = null, fdv = null, reserve = null;
  if (tok) {
    const a = bodies[tok.id]?.data?.attributes ?? {};
    add("cg.name", "Name / symbol (Coingecko)", `${a.name} (${a.symbol})`, "text", [tok.id], "data.attributes.name, .symbol");
    add("cg.price_usd", "Price (Coingecko onchain)", num(a.price_usd), "usd", [tok.id], "data.attributes.price_usd");
    fdv = num(a.fdv_usd);
    add("cg.fdv_usd", "Fully diluted valuation", round(fdv, 2), "usd", [tok.id], "data.attributes.fdv_usd");
    add("cg.market_cap_usd", "Market cap", round(num(a.market_cap_usd), 2), "usd", [tok.id], "data.attributes.market_cap_usd (null when Coingecko has no circulating supply)");
    reserve = num(a.total_reserve_in_usd);
    add("cg.total_reserve_usd", "DEX liquidity, all pools", round(reserve, 2), "usd", [tok.id], "data.attributes.total_reserve_in_usd");
    add("cg.volume_24h_usd", "24h DEX volume", round(num(a.volume_usd?.h24), 2), "usd", [tok.id], "data.attributes.volume_usd.h24");
    cgSupply = num(a.normalized_total_supply);
    cgDecimals = num(a.decimals);
    add("cg.total_supply", "Total supply (Coingecko)", round(cgSupply, 4), "tokens", [tok.id], "data.attributes.normalized_total_supply");
    add("cg.coin_id", "Coingecko coin page", a.coingecko_coin_id ?? "not listed", "text", [tok.id], "data.attributes.coingecko_coin_id");
    const vol24 = num(a.volume_usd?.h24);
    if (reserve && vol24 !== null) add("calc.volume_to_liquidity", "24h volume / liquidity", round(vol24 / reserve, 2), "ratio", [tok.id], "volume_usd.h24 / total_reserve_in_usd");
    if (fdv && reserve !== null) add("calc.liquidity_to_fdv_pct", "Liquidity / FDV", round((reserve / fdv) * 100, 4), "pct", [tok.id], "total_reserve_in_usd / fdv_usd x 100");
  }

  // ---------------- Coingecko token info (holders, authorities, score)
  const info = one("cg.token_info");
  let cgMintAuth = null, cgFreezeAuth = null;
  if (info) {
    const a = bodies[info.id]?.data?.attributes ?? {};
    add("cg.gt_score", "GeckoTerminal score", round(num(a.gt_score), 1), "score", [info.id], "data.attributes.gt_score");
    add("cg.holders_count", "Holder count", num(a.holders?.count), "count", [info.id], "data.attributes.holders.count");
    add("cg.top10_pct", "Top 10 holders' share", round(num(a.holders?.distribution_percentage?.top_10), 2), "pct", [info.id], "data.attributes.holders.distribution_percentage.top_10");
    add("cg.developer_holding_pct", "Developer wallet holding", round(num(a.developer_holding_percentage), 2), "pct", [info.id], "data.attributes.developer_holding_percentage");
    cgMintAuth = a.mint_authority ?? null;
    cgFreezeAuth = a.freeze_authority ?? null;
    add("cg.mint_authority", "Mint authority (Coingecko)", cgMintAuth ?? "unknown", "text", [info.id], "data.attributes.mint_authority");
    add("cg.freeze_authority", "Freeze authority (Coingecko)", cgFreezeAuth ?? "unknown", "text", [info.id], "data.attributes.freeze_authority");
    add("cg.is_honeypot", "Honeypot flag (Coingecko)", a.is_honeypot ?? "unknown", "text", [info.id], "data.attributes.is_honeypot");
  }

  // ---------------- Coingecko top holders
  const th = one("cg.top_holders");
  if (th) {
    const hs = bodies[th.id]?.data?.attributes?.holders ?? [];
    if (hs.length) {
      add("cg.top1_holder_pct", "Largest holder's share", round(num(hs[0].percentage), 2), "pct", [th.id], "holders[0].percentage");
      add("cg.top1_holder", "Largest holder address", hs[0].address, "text", [th.id], "holders[0].address");
    }
  }

  // ---------------- Coingecko pools
  const pools = one("cg.token_pools");
  let topPool = null;
  if (pools) {
    const asOf = Date.parse(pools.fetched_at);
    const subject = (pools.url.match(/\/tokens\/([1-9A-HJ-NP-Za-km-z]+)\/pools/) ?? [])[1];
    // The subject token can sit on either side of a pool: take its own USD price from the matching side.
    const ps = (bodies[pools.id]?.data ?? []).map((p) => {
      const isBase = p.relationships?.base_token?.data?.id === `solana_${subject}`;
      const isQuote = p.relationships?.quote_token?.data?.id === `solana_${subject}`;
      return {
        address: p.attributes.address,
        name: p.attributes.name,
        dex: p.relationships?.dex?.data?.id ?? "unknown",
        reserve: num(p.attributes.reserve_in_usd) ?? 0,
        price: isBase ? num(p.attributes.base_token_price_usd) : isQuote ? num(p.attributes.quote_token_price_usd) : null,
        vol24: num(p.attributes.volume_usd?.h24) ?? 0,
        created: p.attributes.pool_created_at,
      };
    });
    ps.sort((a, b) => b.reserve - a.reserve || (a.address < b.address ? -1 : 1));
    add("cg.pools_listed", "Pools on first page", ps.length, "count", [pools.id], "len(data)");
    if (ps.length) {
      topPool = ps[0];
      add("cg.top_pool", "Deepest pool", `${topPool.name} on ${topPool.dex} (${topPool.address})`, "text", [pools.id], "max reserve_in_usd");
      add("cg.top_pool_reserve_usd", "Deepest pool liquidity", round(topPool.reserve, 2), "usd", [pools.id], "max reserve_in_usd");
      const ages = ps.filter((p) => p.created).map((p) => (asOf - Date.parse(p.created)) / 86400000);
      if (ages.length) add("calc.oldest_pool_age_days", "Oldest listed pool age", round(Math.max(...ages), 1), "days", [pools.id], "evidence fetched_at - min(pool_created_at)");
      const deep = ps.filter((p) => p.reserve >= 10000 && p.price);
      if (deep.length >= 2) {
        const hi = Math.max(...deep.map((p) => p.price)), lo = Math.min(...deep.map((p) => p.price));
        add("calc.price_spread_pct", "Price spread across pools >= $10K liquidity", round(((hi - lo) / lo) * 100, 3), "pct", [pools.id], "(max - min) / min of the token's USD price (base or quote side) over pools with reserve >= $10K");
      }
    }
  }

  // ---------------- OHLCV of the deepest pool
  const oh = one("cg.pool_ohlcv_day");
  if (oh) {
    const rows = (bodies[oh.id]?.data?.attributes?.ohlcv_list ?? []).slice().sort((a, b) => a[0] - b[0]);
    const closes = rows.map((r) => Number(r[4])).filter((x) => Number.isFinite(x) && x > 0);
    add("calc.ohlcv_days", "Daily candles available (deepest pool)", closes.length, "count", [oh.id], "len(ohlcv_list)");
    if (closes.length >= 2) {
      add("calc.return_window_pct", `Price change over ${closes.length} daily closes`, round((closes[closes.length - 1] / closes[0] - 1) * 100, 2), "pct", [oh.id], "last close / first close - 1");
      let peak = closes[0], mdd = 0;
      for (const c of closes) { peak = Math.max(peak, c); mdd = Math.max(mdd, 1 - c / peak); }
      add("calc.max_drawdown_pct", "Max drawdown in window", round(mdd * 100, 2), "pct", [oh.id], "max over t of 1 - close_t / running peak");
      const lr = closes.slice(1).map((c, i) => Math.log(c / closes[i]));
      const mean = lr.reduce((s, x) => s + x, 0) / lr.length;
      const sd = Math.sqrt(lr.reduce((s, x) => s + (x - mean) ** 2, 0) / Math.max(1, lr.length - 1));
      add("calc.daily_vol_pct", "Daily volatility (stdev of log returns)", round(sd * 100, 2), "pct", [oh.id], "sample stdev of ln(close_t / close_t-1)");
    }
  }

  // ---------------- Solana RPC: the mint account itself
  const mint = one("rpc.mint");
  let rpcSupply = null, rpcDecimals = null, rpcMintAuth, rpcFreezeAuth;
  if (mint) {
    const v = bodies[mint.id]?.result?.value;
    const parsed = v?.data?.parsed;
    if (parsed?.type === "mint") {
      const i = parsed.info;
      add("rpc.program", "Token program (Solana)", v.data.program, "text", [mint.id], "result.value.data.program");
      rpcMintAuth = i.mintAuthority ?? null;
      rpcFreezeAuth = i.freezeAuthority ?? null;
      add("rpc.mint_authority", "Mint authority (Solana mint account)", rpcMintAuth ?? "none (revoked)", "text", [mint.id], "parsed.info.mintAuthority");
      add("rpc.freeze_authority", "Freeze authority (Solana mint account)", rpcFreezeAuth ?? "none (revoked)", "text", [mint.id], "parsed.info.freezeAuthority");
      rpcDecimals = Number(i.decimals);
      rpcSupply = Number(BigInt(i.supply)) / 10 ** rpcDecimals;
      add("rpc.supply", "Supply (Solana mint account)", round(rpcSupply, 4), "tokens", [mint.id], "parsed.info.supply / 10^decimals");
      const exts = (i.extensions ?? []).map((e) => e.extension).sort();
      add("rpc.extensions", "Token-2022 extensions", exts.length ? exts.join(", ") : "none", "text", [mint.id], "parsed.info.extensions[].extension");
      for (const e of i.extensions ?? []) {
        if (e.extension === "transferFeeConfig") {
          const bps = Number(e.state?.newerTransferFee?.transferFeeBasisPoints ?? e.state?.olderTransferFee?.transferFeeBasisPoints ?? 0);
          add("rpc.transfer_fee_bps", "Transfer fee (Token-2022)", bps / 100, "pct", [mint.id], "transferFeeConfig.newerTransferFee.transferFeeBasisPoints / 100");
        }
        if (e.extension === "permanentDelegate") add("rpc.permanent_delegate", "Permanent delegate (can move anyone's tokens)", e.state?.delegate ?? "set", "text", [mint.id], "permanentDelegate.delegate");
        if (e.extension === "transferHook") add("rpc.transfer_hook", "Transfer hook program", e.state?.programId ?? "set", "text", [mint.id], "transferHook.programId");
        if (e.extension === "defaultAccountState") add("rpc.default_account_state", "Default account state", e.state?.accountState ?? "set", "text", [mint.id], "defaultAccountState.accountState");
      }
    } else {
      add("rpc.mint_status", "Mint account (Solana)", "not found or not a mint", "text", [mint.id], "result.value");
    }
  }

  // ---------------- Solana RPC: largest token accounts
  const lg = one("rpc.largest");
  if (lg && rpcSupply) {
    const accts = bodies[lg.id]?.result?.value ?? [];
    const amt = accts.map((a) => Number(a.uiAmountString ?? a.uiAmount ?? 0));
    if (amt.length) {
      add("rpc.top1_account_pct", "Largest token account's share of supply (Solana)", round((amt[0] / rpcSupply) * 100, 2), "pct", [lg.id, mint.id], "value[0].uiAmount / supply");
      const t10 = amt.slice(0, 10).reduce((s, x) => s + x, 0);
      add("rpc.top10_accounts_pct", "Top 10 token accounts' share of supply (Solana)", round((t10 / rpcSupply) * 100, 2), "pct", [lg.id, mint.id], "sum(value[0..9].uiAmount) / supply");
    }
  }

  // ---------------- Cross-checks: Coingecko vs the chain
  if (info && mint && rpcMintAuth !== undefined) {
    const cgSaysLive = cgMintAuth === "yes" ? true : cgMintAuth === "no" ? false : null;
    const chainLive = rpcMintAuth !== null;
    add("check.mint_authority_agrees", "Mint authority: Coingecko vs chain", cgSaysLive === null ? "Coingecko unknown" : cgSaysLive === chainLive ? "agree" : "DISAGREE", "text", [info.id, mint.id], "token_info.mint_authority ('yes'/'no') vs mintAuthority != null");
    const cgFz = cgFreezeAuth === "yes" ? true : cgFreezeAuth === "no" ? false : null;
    const chainFz = rpcFreezeAuth !== null;
    add("check.freeze_authority_agrees", "Freeze authority: Coingecko vs chain", cgFz === null ? "Coingecko unknown" : cgFz === chainFz ? "agree" : "DISAGREE", "text", [info.id, mint.id], "token_info.freeze_authority vs freezeAuthority != null");
  }
  if (tok && mint && cgSupply !== null && rpcSupply) {
    add("check.supply_diff_pct", "Supply difference: Coingecko vs chain", round((Math.abs(cgSupply - rpcSupply) / rpcSupply) * 100, 4), "pct", [tok.id, mint.id], "|cg normalized_total_supply - chain supply| / chain supply");
  }
  if (tok && mint && cgDecimals !== null && rpcDecimals !== null) {
    add("check.decimals_agree", "Decimals: Coingecko vs chain", cgDecimals === rpcDecimals ? "agree" : `DISAGREE (${cgDecimals} vs ${rpcDecimals})`, "text", [tok.id, mint.id], "cg decimals == chain decimals");
  }

  return facts;
}

export const factMap = (facts) => Object.fromEntries(facts.map((f) => [f.key, f]));
