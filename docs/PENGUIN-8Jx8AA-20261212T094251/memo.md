# Due-diligence memo: Nietzschean Penguin (PENGUIN)

Mint `8Jx8AAHj86wbQgUTjGuj6GTTL5Ps3cqxKRTvpaJApump` on Solana. Generated 2026-12-12T09:42:51.949Z by Receipts 0.1.0.

**Verdict: CAUTION** (policy `receipts-policy/1`; this is a data screen, not investment advice).

Nietzschean Penguin (PENGUIN) trades at $0.0008074 [E01] with $145.7K [E01] of DEX liquidity and $517.9K [E01] of 24h volume. FDV is $807.4K [E01], so liquidity covers 18.04% [E01] of it. The top 10 of 38,192 [E02] holders own 43.03% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06]. Over the last 31 daily closes the price moved 144.59% [E05] with a max drawdown of 38.71% [E05].

## Findings

- **MEDIUM** DEX liquidity is below $250,000. (DEX liquidity, all pools: $145.7K [E01])
- **MEDIUM** Pools disagree on price by more than 5%. (Price spread across pools >= $10K liquidity: 12985.44% [E04])

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | Nietzschean Penguin (PENGUIN) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.0008074 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $807.4K | [E01] | data.attributes.fdv_usd |
| Market cap | $807.4K | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $145.7K | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $517.9K | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 999,884,414.25 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | nietzschean-penguin | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 3.56x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 18.04% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 69.5/100 | [E02] | data.attributes.gt_score |
| Holder count | 38,192 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 43.03% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | 0.00% | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | no | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | no | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 10.80% | [E03] | holders[0].percentage |
| Largest holder address | CLNEVwuSAiGsvPtE74yLhda4beNfd8qfZXVKkUcAJZDL | [E03] | holders[0].address |
| Pools on first page | 20 | [E04] | len(data) |
| Deepest pool | PENGUIN / SOL on pumpswap (DRAf8QxQY86h7yeHdo9GytXAF6GoTTT8oZjknwXV6dCS) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $154.7K | [E04] | max reserve_in_usd |
| Oldest listed pool age | 329.6 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Price spread across pools >= $10K liquidity | 12985.44% | [E04] | (max - min) / min of the token's USD price (base or quote side) over pools with reserve >= $10K |
| Daily candles available (deepest pool) | 31 | [E05] | len(ohlcv_list) |
| Price change over 31 daily closes | 144.59% | [E05] | last close / first close - 1 |
| Max drawdown in window | 38.71% | [E05] | max over t of 1 - close_t / running peak |
| Daily volatility (stdev of log returns) | 16.86% | [E05] | sample stdev of ln(close_t / close_t-1) |
| Token program (Solana) | spl-token-2022 | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 999,884,414.25 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | metadataPointer, tokenMetadata | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | agree | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | agree | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.00% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/8Jx8AAHj86wbQgUTjGuj6GTTL5Ps3cqxKRTvpaJApump | 2026-12-12T09:42:32.596Z | `f3de82a2367664be...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/8Jx8AAHj86wbQgUTjGuj6GTTL5Ps3cqxKRTvpaJApump/info | 2026-12-12T09:42:32.721Z | `6a14210298918103...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/8Jx8AAHj86wbQgUTjGuj6GTTL5Ps3cqxKRTvpaJApump/top_holders | 2026-12-12T09:42:32.825Z | `d6a3d27246f91d95...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/8Jx8AAHj86wbQgUTjGuj6GTTL5Ps3cqxKRTvpaJApump/pools?page=1 | 2026-12-12T09:42:32.977Z | `a8b48b41768b0082...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/DRAf8QxQY86h7yeHdo9GytXAF6GoTTT8oZjknwXV6dCS/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-12T09:42:33.100Z | `7a94ca021c43e182...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-12T09:42:33.274Z | `2e7608c40b48c5db...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `e3492543b0b05a7d9ec56cc7c9fe1bf77e42b167d8f83cf7812bac8fc44c6354`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
