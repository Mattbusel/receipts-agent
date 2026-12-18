# Due-diligence memo: USELESS COIN (USELESS)

Mint `Dz9mQ9NzkBcCsuGPFJ3r1bS4wgqKMHBPiVuniW8Mbonk` on Solana. Generated 2026-12-18T05:32:40.815Z by Receipts 0.1.0.

**Verdict: NO RED FLAGS FOUND** (policy `receipts-policy/1`; this is a data screen, not investment advice).

USELESS COIN (USELESS) trades at $0.09345 [E01] with $2.18M [E01] of DEX liquidity and $2.32M [E01] of 24h volume. FDV is $93.36M [E01], so liquidity covers 2.33% [E01] of it. The top 10 of 71,664 [E02] holders own 39.20% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06]. Over the last 31 daily closes the price moved -2.42% [E05] with a max drawdown of 31.02% [E05].

## Findings

No policy rule fired.

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | USELESS COIN (USELESS) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.09345 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $93.36M | [E01] | data.attributes.fdv_usd |
| Market cap | $93.44M | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $2.18M | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $2.32M | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 999,076,669.29 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | useless-3 | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 1.07x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 2.33% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 67.6/100 | [E02] | data.attributes.gt_score |
| Holder count | 71,664 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 39.20% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | 0.00% | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | no | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | no | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 8.49% | [E03] | holders[0].percentage |
| Largest holder address | GSAEQH3xBxuwUAboU938yoRZbRkpxsvZjBw3aLT2bnDR | [E03] | holders[0].address |
| Pools on first page | 20 | [E04] | len(data) |
| Deepest pool | USELESS / SOL on raydium (Q2sPHPdUWFMg7M7wwrQKLrn619cAucfRsmhVJffodSp) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $2.37M | [E04] | max reserve_in_usd |
| Oldest listed pool age | 585.5 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Price spread across pools >= $10K liquidity | 2.19% | [E04] | (max - min) / min of the token's USD price (base or quote side) over pools with reserve >= $10K |
| Daily candles available (deepest pool) | 31 | [E05] | len(ohlcv_list) |
| Price change over 31 daily closes | -2.42% | [E05] | last close / first close - 1 |
| Max drawdown in window | 31.02% | [E05] | max over t of 1 - close_t / running peak |
| Daily volatility (stdev of log returns) | 9.16% | [E05] | sample stdev of ln(close_t / close_t-1) |
| Token program (Solana) | spl-token | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 999,076,669.29 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | none | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | agree | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | agree | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.00% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/Dz9mQ9NzkBcCsuGPFJ3r1bS4wgqKMHBPiVuniW8Mbonk | 2026-12-18T05:32:21.885Z | `d58f4e2f042f5f03...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/Dz9mQ9NzkBcCsuGPFJ3r1bS4wgqKMHBPiVuniW8Mbonk/info | 2026-12-18T05:32:22.055Z | `a6b248198fcaf2d2...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/Dz9mQ9NzkBcCsuGPFJ3r1bS4wgqKMHBPiVuniW8Mbonk/top_holders | 2026-12-18T05:32:22.171Z | `0236dfee57adafaa...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/Dz9mQ9NzkBcCsuGPFJ3r1bS4wgqKMHBPiVuniW8Mbonk/pools?page=1 | 2026-12-18T05:32:22.355Z | `57673f2cd89c5d45...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/Q2sPHPdUWFMg7M7wwrQKLrn619cAucfRsmhVJffodSp/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-18T05:32:22.533Z | `69c1648bad90a915...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-18T05:32:22.628Z | `b4d0c551d16cc628...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `d079bb6be985f80e30fe5606dfc01cf07e3a809dcce77487399f0bfc75015874`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
