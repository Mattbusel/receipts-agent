// Policy: turns facts into findings and a verdict. Thresholds live in the signed payload, so a reader sees the exact rules.
import { factMap } from "./facts.js";

export const DEFAULT_POLICY = {
  version: "receipts-policy/1",
  min_liquidity_usd_high: 50000,
  min_liquidity_usd_medium: 250000,
  min_liquidity_to_fdv_pct: 1,
  max_top10_pct_medium: 50,
  max_top10_pct_high: 80,
  max_developer_pct: 10,
  min_pool_age_days: 3,
  max_price_spread_pct: 5,
  max_drawdown_pct: 50,
  min_gt_score: 30,
  max_supply_diff_pct: 1,
  max_volume_to_liquidity: 10,
};

const RANK = { high: 3, medium: 2, low: 1, info: 0 };

export function evaluate(facts, policy = DEFAULT_POLICY) {
  const f = factMap(facts);
  const v = (k) => f[k]?.value;
  const findings = [];
  const add = (severity, title, keys) => findings.push({ severity, title, facts: keys.filter((k) => f[k]) });

  if (v("rpc.mint_authority") !== undefined && v("rpc.mint_authority") !== "none (revoked)")
    add("high", "Mint authority is live on-chain: new supply can be minted at any time.", ["rpc.mint_authority"]);
  if (v("rpc.freeze_authority") !== undefined && v("rpc.freeze_authority") !== "none (revoked)")
    add("high", "Freeze authority is live on-chain: holder accounts can be frozen.", ["rpc.freeze_authority"]);
  if (f["rpc.permanent_delegate"]) add("high", "Token-2022 permanent delegate: one key can move or burn tokens from any account.", ["rpc.permanent_delegate"]);
  if (f["rpc.transfer_hook"]) add("medium", "Token-2022 transfer hook: every transfer runs a custom program that can block or tax it.", ["rpc.transfer_hook"]);
  if (v("rpc.transfer_fee_bps") > 0) add("medium", "Token-2022 transfer fee is charged on every transfer.", ["rpc.transfer_fee_bps"]);
  if (v("rpc.default_account_state") === "frozen") add("high", "New token accounts start frozen (Token-2022 default account state).", ["rpc.default_account_state"]);
  if (v("rpc.mint_status")) add("high", "The mint account could not be read on-chain.", ["rpc.mint_status"]);
  if (v("cg.is_honeypot") === "yes") add("high", "Coingecko flags this token as a honeypot.", ["cg.is_honeypot"]);

  const liq = v("cg.total_reserve_usd");
  if (typeof liq === "number") {
    if (liq < policy.min_liquidity_usd_high) add("high", `DEX liquidity is below $${policy.min_liquidity_usd_high.toLocaleString("en-US")}.`, ["cg.total_reserve_usd"]);
    else if (liq < policy.min_liquidity_usd_medium) add("medium", `DEX liquidity is below $${policy.min_liquidity_usd_medium.toLocaleString("en-US")}.`, ["cg.total_reserve_usd"]);
  }
  if (typeof v("calc.liquidity_to_fdv_pct") === "number" && v("calc.liquidity_to_fdv_pct") < policy.min_liquidity_to_fdv_pct)
    add("medium", `On-chain DEX liquidity is under ${policy.min_liquidity_to_fdv_pct}% of FDV (centralized-exchange depth is not counted).`, ["calc.liquidity_to_fdv_pct", "cg.total_reserve_usd", "cg.fdv_usd"]);

  if (typeof v("calc.volume_to_liquidity") === "number" && v("calc.volume_to_liquidity") > policy.max_volume_to_liquidity)
    add("medium", `24h volume is more than ${policy.max_volume_to_liquidity}x the pool liquidity: heavy churn, bots or wash trading are likely.`, ["calc.volume_to_liquidity", "cg.volume_24h_usd", "cg.total_reserve_usd"]);

  const t10 = v("cg.top10_pct");
  if (typeof t10 === "number") {
    if (t10 > policy.max_top10_pct_high) add("high", `Top 10 holders own more than ${policy.max_top10_pct_high}% of supply.`, ["cg.top10_pct", "rpc.top10_accounts_pct"]);
    else if (t10 > policy.max_top10_pct_medium) add("medium", `Top 10 holders own more than ${policy.max_top10_pct_medium}% of supply (may include locks, vesting or exchange wallets: check the addresses).`, ["cg.top10_pct", "cg.top1_holder", "rpc.top10_accounts_pct"]);
  }
  if (typeof v("cg.developer_holding_pct") === "number" && v("cg.developer_holding_pct") > policy.max_developer_pct)
    add("medium", `Developer wallet holds more than ${policy.max_developer_pct}% of supply.`, ["cg.developer_holding_pct"]);
  if (typeof v("calc.oldest_pool_age_days") === "number" && v("calc.oldest_pool_age_days") < policy.min_pool_age_days)
    add("medium", `Oldest pool is younger than ${policy.min_pool_age_days} days: no trading history to judge.`, ["calc.oldest_pool_age_days"]);
  if (typeof v("calc.price_spread_pct") === "number" && v("calc.price_spread_pct") > policy.max_price_spread_pct)
    add("medium", `Pools disagree on price by more than ${policy.max_price_spread_pct}%.`, ["calc.price_spread_pct"]);
  if (typeof v("calc.max_drawdown_pct") === "number" && v("calc.max_drawdown_pct") > policy.max_drawdown_pct)
    add("medium", `Price fell more than ${policy.max_drawdown_pct}% from its peak inside the window.`, ["calc.max_drawdown_pct", "calc.return_window_pct"]);
  if (typeof v("cg.gt_score") === "number" && v("cg.gt_score") < policy.min_gt_score)
    add("medium", `GeckoTerminal score is below ${policy.min_gt_score}.`, ["cg.gt_score"]);

  for (const k of ["check.mint_authority_agrees", "check.freeze_authority_agrees", "check.decimals_agree"])
    if (typeof v(k) === "string" && v(k).startsWith("DISAGREE")) add("medium", "Coingecko and the Solana chain disagree (see the cross-check).", [k]);
  if (typeof v("check.supply_diff_pct") === "number" && v("check.supply_diff_pct") > policy.max_supply_diff_pct)
    add("medium", `Coingecko's supply differs from the chain by more than ${policy.max_supply_diff_pct}%.`, ["check.supply_diff_pct", "cg.total_supply", "rpc.supply"]);

  findings.sort((a, b) => RANK[b.severity] - RANK[a.severity] || (a.title < b.title ? -1 : 1));
  const worst = findings[0]?.severity;
  const verdict = worst === "high" ? "HIGH RISK" : worst === "medium" ? "CAUTION" : "NO RED FLAGS FOUND";
  return { findings, verdict };
}
