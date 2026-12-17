# Due-diligence memo: Achi (Achi)

Mint `7vyEg5W8vQhk9fnu6TzXvTfmSncfdiWKjVWFxB4Fpump` on Solana. Generated 2026-12-17T22:13:00.127Z by Receipts 0.1.0.

**Verdict: HIGH RISK** (policy `receipts-policy/1`; this is a data screen, not investment advice).

Achi (Achi) trades at $0.0001305 [E01] with $16.6K [E01] of DEX liquidity and $672.4K [E01] of 24h volume. FDV is $125.6K [E01], so liquidity covers 13.18% [E01] of it. The top 10 of 3,278 [E02] holders own 27.47% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06]. Over the last 2 daily closes the price moved -22.34% [E05] with a max drawdown of 22.34% [E05].

## Findings

- **HIGH** DEX liquidity is below $50,000. (DEX liquidity, all pools: $16.6K [E01])
- **MEDIUM** 24h volume is more than 10x the pool liquidity: heavy churn, bots or wash trading are likely. (24h volume / liquidity: 40.62x [E01]; 24h DEX volume: $672.4K [E01]; DEX liquidity, all pools: $16.6K [E01])
- **MEDIUM** Oldest pool is younger than 3 days: no trading history to judge. (Oldest listed pool age: 1.8 days [E04])
- **MEDIUM** Pools disagree on price by more than 5%. (Price spread across pools >= $10K liquidity: 28.03% [E04])

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | Achi (Achi) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.0001305 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $125.6K | [E01] | data.attributes.fdv_usd |
| Market cap | n/a | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $16.6K | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $672.4K | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 962,290,768.52 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | not listed | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 40.62x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 13.18% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 67.5/100 | [E02] | data.attributes.gt_score |
| Holder count | 3,278 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 27.47% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | 0.00% | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | no | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | no | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 11.60% | [E03] | holders[0].percentage |
| Largest holder address | FXKT46S6or8Y9UgFoEBCHNfRZZH5rqGzFcWmgcMEwthw | [E03] | holders[0].address |
| Pools on first page | 20 | [E04] | len(data) |
| Deepest pool | Achi / SOL on pumpswap (FXKT46S6or8Y9UgFoEBCHNfRZZH5rqGzFcWmgcMEwthw) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $28.5K | [E04] | max reserve_in_usd |
| Oldest listed pool age | 1.8 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Price spread across pools >= $10K liquidity | 28.03% | [E04] | (max - min) / min of the token's USD price (base or quote side) over pools with reserve >= $10K |
| Daily candles available (deepest pool) | 2 | [E05] | len(ohlcv_list) |
| Price change over 2 daily closes | -22.34% | [E05] | last close / first close - 1 |
| Max drawdown in window | 22.34% | [E05] | max over t of 1 - close_t / running peak |
| Daily volatility (stdev of log returns) | 0.00% | [E05] | sample stdev of ln(close_t / close_t-1) |
| Token program (Solana) | spl-token-2022 | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 962,273,889.51 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | metadataPointer, tokenMetadata | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | agree | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | agree | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.00% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/7vyEg5W8vQhk9fnu6TzXvTfmSncfdiWKjVWFxB4Fpump | 2026-12-17T22:12:40.591Z | `dd23021ecfa815c0...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/7vyEg5W8vQhk9fnu6TzXvTfmSncfdiWKjVWFxB4Fpump/info | 2026-12-17T22:12:40.817Z | `179816509b61d8e3...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/7vyEg5W8vQhk9fnu6TzXvTfmSncfdiWKjVWFxB4Fpump/top_holders | 2026-12-17T22:12:40.948Z | `f818bc72e990286f...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/7vyEg5W8vQhk9fnu6TzXvTfmSncfdiWKjVWFxB4Fpump/pools?page=1 | 2026-12-17T22:12:41.139Z | `853b8db296200794...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/FXKT46S6or8Y9UgFoEBCHNfRZZH5rqGzFcWmgcMEwthw/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-17T22:12:41.309Z | `048e206a47e8d061...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-17T22:12:41.462Z | `89233a6430ac630e...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `70ab535a6bbc96363f7e9acbc63bcf468fac996615c150099087a90209b40fe2`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
