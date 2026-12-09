# Due-diligence memo: Claudia (CLAUDIA)

Mint `2j5SaS7xy776qCBpyPQbZjyQSAtKiFgrwjfErthnW2ZM` on Solana. Generated 2026-12-09T11:36:50.156Z by Receipts 0.1.0.

**Verdict: NO RED FLAGS FOUND** (policy `receipts-policy/1`; this is a data screen, not investment advice).

Claudia (CLAUDIA) trades at $0.01533 [E01] with $373.8K [E01] of DEX liquidity and $1.87M [E01] of 24h volume. FDV is $14.51M [E01], so liquidity covers 2.58% [E01] of it. The top 10 of 19,533 [E02] holders own 20.24% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06]. Over the last 31 daily closes the price moved 146.58% [E05] with a max drawdown of 37.79% [E05].

## Findings

No policy rule fired.

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | Claudia (CLAUDIA) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.01533 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $14.51M | [E01] | data.attributes.fdv_usd |
| Market cap | $14.51M | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $373.8K | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $1.87M | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 946,211,320.69 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | claudia-2 | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 4.99x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 2.58% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 93.2/100 | [E02] | data.attributes.gt_score |
| Holder count | 19,533 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 20.24% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | 0.00% | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | no | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | no | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 4.47% | [E03] | holders[0].percentage |
| Largest holder address | BxSyCeHn7v6JUzRrLonRf2QjVv8TQvHTUa8jfD3VqewA | [E03] | holders[0].address |
| Pools on first page | 20 | [E04] | len(data) |
| Deepest pool | CLAUDIA / SOL on pumpswap (Fe7bpDYCs74GqiCUF14HwgUMToPKV1d9mDYVX5BTohFr) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $579.1K | [E04] | max reserve_in_usd |
| Oldest listed pool age | 63.4 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Price spread across pools >= $10K liquidity | 1.75% | [E04] | (max - min) / min of the token's USD price (base or quote side) over pools with reserve >= $10K |
| Daily candles available (deepest pool) | 31 | [E05] | len(ohlcv_list) |
| Price change over 31 daily closes | 146.58% | [E05] | last close / first close - 1 |
| Max drawdown in window | 37.79% | [E05] | max over t of 1 - close_t / running peak |
| Daily volatility (stdev of log returns) | 21.56% | [E05] | sample stdev of ln(close_t / close_t-1) |
| Token program (Solana) | spl-token-2022 | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 946,211,320.69 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | metadataPointer, tokenMetadata | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | agree | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | agree | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.00% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/2j5SaS7xy776qCBpyPQbZjyQSAtKiFgrwjfErthnW2ZM | 2026-12-09T11:36:31.012Z | `d674328e063379e8...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/2j5SaS7xy776qCBpyPQbZjyQSAtKiFgrwjfErthnW2ZM/info | 2026-12-09T11:36:31.152Z | `84d4eb581f8ec2ce...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/2j5SaS7xy776qCBpyPQbZjyQSAtKiFgrwjfErthnW2ZM/top_holders | 2026-12-09T11:36:31.260Z | `f01d979890e4d52d...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/2j5SaS7xy776qCBpyPQbZjyQSAtKiFgrwjfErthnW2ZM/pools?page=1 | 2026-12-09T11:36:31.484Z | `c84fda2793560243...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/Fe7bpDYCs74GqiCUF14HwgUMToPKV1d9mDYVX5BTohFr/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-09T11:36:31.627Z | `fc882ba4bd4c4980...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-09T11:36:31.709Z | `5aa8e59d2eaf6b8b...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `cd715f7198c925ce1c2887d30e633ea6b71dd539d1f67b72665cf05336ce7013`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
