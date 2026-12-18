# Due-diligence memo: パンチ (Punch)

Mint `NV2RYH954cTJ3ckFUpvfqaQXU4ARqqDH3562nFSpump` on Solana. Generated 2026-12-18T22:07:47.707Z by Receipts 0.1.0.

**Verdict: CAUTION** (policy `receipts-policy/1`; this is a data screen, not investment advice).

パンチ (Punch) trades at $0.001316 [E01] with $244.9K [E01] of DEX liquidity and $851.9K [E01] of 24h volume. FDV is $1.32M [E01], so liquidity covers 18.61% [E01] of it. The top 10 of 30,473 [E02] holders own 20.79% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06]. Over the last 31 daily closes the price moved 528.44% [E05] with a max drawdown of 74.57% [E05].

## Findings

- **MEDIUM** DEX liquidity is below $250,000. (DEX liquidity, all pools: $244.9K [E01])
- **MEDIUM** Pools disagree on price by more than 5%. (Price spread across pools >= $10K liquidity: 308.58% [E04])
- **MEDIUM** Price fell more than 50% from its peak inside the window. (Max drawdown in window: 74.57% [E05]; Price change over 31 daily closes: 528.44% [E05])

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | パンチ (Punch) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.001316 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $1.32M | [E01] | data.attributes.fdv_usd |
| Market cap | $1.32M | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $244.9K | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $851.9K | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 999,659,239.07 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | punch-2 | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 3.48x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 18.61% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 86.0/100 | [E02] | data.attributes.gt_score |
| Holder count | 30,473 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 20.79% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | 0.00% | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | no | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | no | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 10.02% | [E03] | holders[0].percentage |
| Largest holder address | A6KHMiFzn9AM7VKBtVP4fZNY9bCo2jP63R9dphaW1vrq | [E03] | holders[0].address |
| Pools on first page | 20 | [E04] | len(data) |
| Deepest pool | Punch / SOL on pumpswap (A6KHMiFzn9AM7VKBtVP4fZNY9bCo2jP63R9dphaW1vrq) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $263.5K | [E04] | max reserve_in_usd |
| Oldest listed pool age | 316.5 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Price spread across pools >= $10K liquidity | 308.58% | [E04] | (max - min) / min of the token's USD price (base or quote side) over pools with reserve >= $10K |
| Daily candles available (deepest pool) | 31 | [E05] | len(ohlcv_list) |
| Price change over 31 daily closes | 528.44% | [E05] | last close / first close - 1 |
| Max drawdown in window | 74.57% | [E05] | max over t of 1 - close_t / running peak |
| Daily volatility (stdev of log returns) | 40.47% | [E05] | sample stdev of ln(close_t / close_t-1) |
| Token program (Solana) | spl-token-2022 | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 999,659,239.07 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | metadataPointer, tokenMetadata | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | agree | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | agree | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.00% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/NV2RYH954cTJ3ckFUpvfqaQXU4ARqqDH3562nFSpump | 2026-12-18T22:07:28.665Z | `e01956c8079bb2f8...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/NV2RYH954cTJ3ckFUpvfqaQXU4ARqqDH3562nFSpump/info | 2026-12-18T22:07:28.845Z | `181e781c429780f5...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/NV2RYH954cTJ3ckFUpvfqaQXU4ARqqDH3562nFSpump/top_holders | 2026-12-18T22:07:28.979Z | `869bf737835d2909...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/NV2RYH954cTJ3ckFUpvfqaQXU4ARqqDH3562nFSpump/pools?page=1 | 2026-12-18T22:07:29.188Z | `dcefb06bff0dc367...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/A6KHMiFzn9AM7VKBtVP4fZNY9bCo2jP63R9dphaW1vrq/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-18T22:07:29.317Z | `437966a4f22c0ea4...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-18T22:07:29.364Z | `1fc03070b861b1b0...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `674cbf3e24960618f2eec6783574f31b1c6481190a3f45ff9f60f8e01a327dbc`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
