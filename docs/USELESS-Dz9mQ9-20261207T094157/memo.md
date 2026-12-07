# Due-diligence memo: USELESS COIN (USELESS)

Mint `Dz9mQ9NzkBcCsuGPFJ3r1bS4wgqKMHBPiVuniW8Mbonk` on Solana. Generated 2026-12-07T09:41:57.418Z by Receipts 0.1.0.

**Verdict: CAUTION** (policy `receipts-policy/1`; this is a data screen, not investment advice).

USELESS COIN (USELESS) trades at $0.08132 [E01] with $2.10M [E01] of DEX liquidity and $1.25M [E01] of 24h volume. FDV is $81.24M [E01], so liquidity covers 2.58% [E01] of it. The top 10 of 71,392 [E02] holders own 39.66% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06]. Over the last 31 daily closes the price moved -40.69% [E05] with a max drawdown of 51.72% [E05].

## Findings

- **MEDIUM** Pools disagree on price by more than 5%. (Price spread across pools >= $10K liquidity: 6.38% [E04])
- **MEDIUM** Price fell more than 50% from its peak inside the window. (Max drawdown in window: 51.72% [E05]; Price change over 31 daily closes: -40.69% [E05])

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | USELESS COIN (USELESS) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.08132 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $81.24M | [E01] | data.attributes.fdv_usd |
| Market cap | $81.31M | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $2.10M | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $1.25M | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 999,076,787.29 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | useless-3 | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 0.60x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 2.58% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 83.9/100 | [E02] | data.attributes.gt_score |
| Holder count | 71,392 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 39.66% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | 0.00% | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | no | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | no | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 8.49% | [E03] | holders[0].percentage |
| Largest holder address | GSAEQH3xBxuwUAboU938yoRZbRkpxsvZjBw3aLT2bnDR | [E03] | holders[0].address |
| Pools on first page | 20 | [E04] | len(data) |
| Deepest pool | USELESS / SOL on raydium (Q2sPHPdUWFMg7M7wwrQKLrn619cAucfRsmhVJffodSp) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $2.34M | [E04] | max reserve_in_usd |
| Oldest listed pool age | 574.7 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Price spread across pools >= $10K liquidity | 6.38% | [E04] | (max - min) / min of the token's USD price (base or quote side) over pools with reserve >= $10K |
| Daily candles available (deepest pool) | 31 | [E05] | len(ohlcv_list) |
| Price change over 31 daily closes | -40.69% | [E05] | last close / first close - 1 |
| Max drawdown in window | 51.72% | [E05] | max over t of 1 - close_t / running peak |
| Daily volatility (stdev of log returns) | 10.23% | [E05] | sample stdev of ln(close_t / close_t-1) |
| Token program (Solana) | spl-token | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 999,076,787.29 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | none | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | agree | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | agree | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.00% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/Dz9mQ9NzkBcCsuGPFJ3r1bS4wgqKMHBPiVuniW8Mbonk | 2026-12-07T09:41:38.206Z | `d4581694738d2cdd...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/Dz9mQ9NzkBcCsuGPFJ3r1bS4wgqKMHBPiVuniW8Mbonk/info | 2026-12-07T09:41:38.419Z | `fe7bc5f9270324c0...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/Dz9mQ9NzkBcCsuGPFJ3r1bS4wgqKMHBPiVuniW8Mbonk/top_holders | 2026-12-07T09:41:38.576Z | `0073695e57329a15...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/Dz9mQ9NzkBcCsuGPFJ3r1bS4wgqKMHBPiVuniW8Mbonk/pools?page=1 | 2026-12-07T09:41:38.784Z | `883a46b1f532e82f...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/Q2sPHPdUWFMg7M7wwrQKLrn619cAucfRsmhVJffodSp/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-07T09:41:38.960Z | `4297d14e73d04c47...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-07T09:41:39.074Z | `48426513bf555e6a...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `b085e02b501edcea21425b2cb13334e9b4ecea69c119727fba23a4907fbbbb7b`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
