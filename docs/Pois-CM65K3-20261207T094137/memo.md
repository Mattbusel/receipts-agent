# Due-diligence memo: Pois (Pois)

Mint `CM65K38bqGePYkNQBjGRRDYMhyxgh9xTQg2HPQTFpump` on Solana. Generated 2026-12-07T09:41:37.306Z by Receipts 0.1.0.

**Verdict: CAUTION** (policy `receipts-policy/1`; this is a data screen, not investment advice).

Pois (Pois) trades at $0.002246 [E01] with $88.9K [E01] of DEX liquidity and $1.15M [E01] of 24h volume. FDV is $2.24M [E01], so liquidity covers 3.96% [E01] of it. The top 10 of 6,226 [E02] holders own 26.63% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06]. Over the last 12 daily closes the price moved 1931.54% [E05] with a max drawdown of 16.90% [E05].

## Findings

- **MEDIUM** 24h volume is more than 10x the pool liquidity: heavy churn, bots or wash trading are likely. (24h volume / liquidity: 12.95x [E01]; 24h DEX volume: $1.15M [E01]; DEX liquidity, all pools: $88.9K [E01])
- **MEDIUM** DEX liquidity is below $250,000. (DEX liquidity, all pools: $88.9K [E01])

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | Pois (Pois) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.002246 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $2.24M | [E01] | data.attributes.fdv_usd |
| Market cap | $2.24M | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $88.9K | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $1.15M | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 998,376,862.74 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | pois | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 12.95x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 3.96% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 83.4/100 | [E02] | data.attributes.gt_score |
| Holder count | 6,226 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 26.63% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | 0.00% | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | no | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | no | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 3.39% | [E03] | holders[0].percentage |
| Largest holder address | GgbCFRHHAPv5i1fqt1D1buf8FPNA31oKrkZvXDyZymsT | [E03] | holders[0].address |
| Pools on first page | 20 | [E04] | len(data) |
| Deepest pool | Pois / SOL on meteora (Ds9jNxgMP9thE16T3336o812wdEPMFM9sUtQJa27MMGF) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $173.4K | [E04] | max reserve_in_usd |
| Oldest listed pool age | 438.2 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Price spread across pools >= $10K liquidity | 4.64% | [E04] | (max - min) / min of the token's USD price (base or quote side) over pools with reserve >= $10K |
| Daily candles available (deepest pool) | 12 | [E05] | len(ohlcv_list) |
| Price change over 12 daily closes | 1931.54% | [E05] | last close / first close - 1 |
| Max drawdown in window | 16.90% | [E05] | max over t of 1 - close_t / running peak |
| Daily volatility (stdev of log returns) | 33.65% | [E05] | sample stdev of ln(close_t / close_t-1) |
| Token program (Solana) | spl-token | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 998,376,862.74 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | none | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | agree | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | agree | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.00% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/CM65K38bqGePYkNQBjGRRDYMhyxgh9xTQg2HPQTFpump | 2026-12-07T09:41:18.086Z | `f8388ef20eca5523...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/CM65K38bqGePYkNQBjGRRDYMhyxgh9xTQg2HPQTFpump/info | 2026-12-07T09:41:18.221Z | `c397ffd9c02b0e3a...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/CM65K38bqGePYkNQBjGRRDYMhyxgh9xTQg2HPQTFpump/top_holders | 2026-12-07T09:41:18.415Z | `797c922bf910a9b0...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/CM65K38bqGePYkNQBjGRRDYMhyxgh9xTQg2HPQTFpump/pools?page=1 | 2026-12-07T09:41:18.692Z | `40234e4b95751104...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/Ds9jNxgMP9thE16T3336o812wdEPMFM9sUtQJa27MMGF/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-07T09:41:18.878Z | `51e60f7983165f33...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-07T09:41:18.961Z | `5494fd17c8e42148...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `2f6fb1615a28ac643536488e98fcda5d1a6071e263a153b314a854211f0a8675`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
