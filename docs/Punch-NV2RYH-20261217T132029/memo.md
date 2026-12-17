# Due-diligence memo: パンチ (Punch)

Mint `NV2RYH954cTJ3ckFUpvfqaQXU4ARqqDH3562nFSpump` on Solana. Generated 2026-12-17T13:20:29.950Z by Receipts 0.1.0.

**Verdict: CAUTION** (policy `receipts-policy/1`; this is a data screen, not investment advice).

パンチ (Punch) trades at $0.001032 [E01] with $236.6K [E01] of DEX liquidity and $547.5K [E01] of 24h volume. FDV is $1.03M [E01], so liquidity covers 22.92% [E01] of it. The top 10 of 30,340 [E02] holders own 21.61% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06]. Over the last 31 daily closes the price moved 331.51% [E05] with a max drawdown of 68.73% [E05].

## Findings

- **MEDIUM** DEX liquidity is below $250,000. (DEX liquidity, all pools: $236.6K [E01])
- **MEDIUM** Price fell more than 50% from its peak inside the window. (Max drawdown in window: 68.73% [E05]; Price change over 31 daily closes: 331.51% [E05])

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | パンチ (Punch) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.001032 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $1.03M | [E01] | data.attributes.fdv_usd |
| Market cap | $1.03M | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $236.6K | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $547.5K | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 999,660,617.39 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | punch-2 | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 2.31x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 22.92% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 88.6/100 | [E02] | data.attributes.gt_score |
| Holder count | 30,340 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 21.61% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | 0.00% | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | no | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | no | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 11.19% | [E03] | holders[0].percentage |
| Largest holder address | A6KHMiFzn9AM7VKBtVP4fZNY9bCo2jP63R9dphaW1vrq | [E03] | holders[0].address |
| Pools on first page | 20 | [E04] | len(data) |
| Deepest pool | Punch / SOL on pumpswap (A6KHMiFzn9AM7VKBtVP4fZNY9bCo2jP63R9dphaW1vrq) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $227.4K | [E04] | max reserve_in_usd |
| Oldest listed pool age | 315.2 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Price spread across pools >= $10K liquidity | 0.82% | [E04] | (max - min) / min of the token's USD price (base or quote side) over pools with reserve >= $10K |
| Daily candles available (deepest pool) | 31 | [E05] | len(ohlcv_list) |
| Price change over 31 daily closes | 331.51% | [E05] | last close / first close - 1 |
| Max drawdown in window | 68.73% | [E05] | max over t of 1 - close_t / running peak |
| Daily volatility (stdev of log returns) | 39.48% | [E05] | sample stdev of ln(close_t / close_t-1) |
| Token program (Solana) | spl-token-2022 | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 999,660,617.39 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | metadataPointer, tokenMetadata | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | agree | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | agree | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.00% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/NV2RYH954cTJ3ckFUpvfqaQXU4ARqqDH3562nFSpump | 2026-12-17T13:20:10.995Z | `bfea2ed0441e335d...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/NV2RYH954cTJ3ckFUpvfqaQXU4ARqqDH3562nFSpump/info | 2026-12-17T13:20:11.187Z | `8f448d7157375947...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/NV2RYH954cTJ3ckFUpvfqaQXU4ARqqDH3562nFSpump/top_holders | 2026-12-17T13:20:11.303Z | `fccb2626c0bafd0b...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/NV2RYH954cTJ3ckFUpvfqaQXU4ARqqDH3562nFSpump/pools?page=1 | 2026-12-17T13:20:11.523Z | `aa30f2745da45fc6...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/A6KHMiFzn9AM7VKBtVP4fZNY9bCo2jP63R9dphaW1vrq/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-17T13:20:11.691Z | `e79263fdac2b8629...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-17T13:20:11.746Z | `2a17fec4b2f195a0...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `9bdd84e9be8f9f8cfe8d87cb17de3e6bdf8732c86d3a0e2c94a168ebeaca5e5d`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
