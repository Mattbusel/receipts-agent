# Due-diligence memo: パンチ (Punch)

Mint `NV2RYH954cTJ3ckFUpvfqaQXU4ARqqDH3562nFSpump` on Solana. Generated 2026-12-13T04:36:51.637Z by Receipts 0.1.0.

**Verdict: NO RED FLAGS FOUND** (policy `receipts-policy/1`; this is a data screen, not investment advice).

パンチ (Punch) trades at $0.002058 [E01] with $306.9K [E01] of DEX liquidity and $2.74M [E01] of 24h volume. FDV is $2.06M [E01], so liquidity covers 14.92% [E01] of it. The top 10 of 31,429 [E02] holders own 18.11% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06]. Over the last 31 daily closes the price moved 552.11% [E05] with a max drawdown of 45.37% [E05].

## Findings

No policy rule fired.

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | パンチ (Punch) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.002058 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $2.06M | [E01] | data.attributes.fdv_usd |
| Market cap | $2.06M | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $306.9K | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $2.74M | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 999,678,229.52 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | punch-2 | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 8.92x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 14.92% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 89.1/100 | [E02] | data.attributes.gt_score |
| Holder count | 31,429 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 18.11% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | 0.00% | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | no | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | no | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 7.47% | [E03] | holders[0].percentage |
| Largest holder address | A6KHMiFzn9AM7VKBtVP4fZNY9bCo2jP63R9dphaW1vrq | [E03] | holders[0].address |
| Pools on first page | 20 | [E04] | len(data) |
| Deepest pool | Punch / SOL on pumpswap (A6KHMiFzn9AM7VKBtVP4fZNY9bCo2jP63R9dphaW1vrq) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $314.2K | [E04] | max reserve_in_usd |
| Oldest listed pool age | 310.8 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Price spread across pools >= $10K liquidity | 0.41% | [E04] | (max - min) / min of the token's USD price (base or quote side) over pools with reserve >= $10K |
| Daily candles available (deepest pool) | 31 | [E05] | len(ohlcv_list) |
| Price change over 31 daily closes | 552.11% | [E05] | last close / first close - 1 |
| Max drawdown in window | 45.37% | [E05] | max over t of 1 - close_t / running peak |
| Daily volatility (stdev of log returns) | 38.30% | [E05] | sample stdev of ln(close_t / close_t-1) |
| Token program (Solana) | spl-token-2022 | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 999,678,229.52 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | metadataPointer, tokenMetadata | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | agree | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | agree | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.00% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/NV2RYH954cTJ3ckFUpvfqaQXU4ARqqDH3562nFSpump | 2026-12-13T04:36:32.734Z | `014fff83b86f86f6...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/NV2RYH954cTJ3ckFUpvfqaQXU4ARqqDH3562nFSpump/info | 2026-12-13T04:36:32.877Z | `538ba3b5838a5563...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/NV2RYH954cTJ3ckFUpvfqaQXU4ARqqDH3562nFSpump/top_holders | 2026-12-13T04:36:33.037Z | `4d0c1b4e4a1b2af0...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/NV2RYH954cTJ3ckFUpvfqaQXU4ARqqDH3562nFSpump/pools?page=1 | 2026-12-13T04:36:33.219Z | `0ae531e243bbf04f...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/A6KHMiFzn9AM7VKBtVP4fZNY9bCo2jP63R9dphaW1vrq/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-13T04:36:33.344Z | `6f83f18ca755f9c9...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-13T04:36:33.400Z | `576580abd891e9e0...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `cdccd5a0df7250739383f88551a8a64a8af3922a2e61ac09186f0453f1ad1c13`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
