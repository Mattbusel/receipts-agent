# Due-diligence memo: Catecoin (CATE)

Mint `Ai66LHZG9MCzg1WKdawwqduVAXpNDUuV8M3uyq5ppump` on Solana. Generated 2026-12-08T18:41:32.466Z by Receipts 0.1.0.

**Verdict: NO RED FLAGS FOUND** (policy `receipts-policy/1`; this is a data screen, not investment advice).

Catecoin (CATE) trades at $0.02024 [E01] with $830.5K [E01] of DEX liquidity and $512.1K [E01] of 24h volume. FDV is $19.51M [E01], so liquidity covers 4.26% [E01] of it. The top 10 of 143,482 [E02] holders own 16.97% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06]. Over the last 31 daily closes the price moved -32.80% [E05] with a max drawdown of 49.69% [E05].

## Findings

No policy rule fired.

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | Catecoin (CATE) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.02024 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $19.51M | [E01] | data.attributes.fdv_usd |
| Market cap | $19.52M | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $830.5K | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $512.1K | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 964,138,895.69 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | not listed | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 0.62x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 4.26% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 81.0/100 | [E02] | data.attributes.gt_score |
| Holder count | 143,482 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 16.97% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | 0.00% | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | no | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | no | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 3.34% | [E03] | holders[0].percentage |
| Largest holder address | HMzvsEEmtzHhvZNw9uwbaG85HCTmFnkbhzUx16cy7ca3 | [E03] | holders[0].address |
| Pools on first page | 20 | [E04] | len(data) |
| Deepest pool | CATE / SOL on pumpswap (HMzvsEEmtzHhvZNw9uwbaG85HCTmFnkbhzUx16cy7ca3) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $1.30M | [E04] | max reserve_in_usd |
| Oldest listed pool age | 135.1 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Price spread across pools >= $10K liquidity | 0.60% | [E04] | (max - min) / min of the token's USD price (base or quote side) over pools with reserve >= $10K |
| Daily candles available (deepest pool) | 31 | [E05] | len(ohlcv_list) |
| Price change over 31 daily closes | -32.80% | [E05] | last close / first close - 1 |
| Max drawdown in window | 49.69% | [E05] | max over t of 1 - close_t / running peak |
| Daily volatility (stdev of log returns) | 10.18% | [E05] | sample stdev of ln(close_t / close_t-1) |
| Token program (Solana) | spl-token-2022 | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 964,138,893.18 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | metadataPointer, tokenMetadata | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | agree | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | agree | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.00% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/Ai66LHZG9MCzg1WKdawwqduVAXpNDUuV8M3uyq5ppump | 2026-12-08T18:41:13.684Z | `db22d59857621fad...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/Ai66LHZG9MCzg1WKdawwqduVAXpNDUuV8M3uyq5ppump/info | 2026-12-08T18:41:13.836Z | `44335adeb809cf02...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/Ai66LHZG9MCzg1WKdawwqduVAXpNDUuV8M3uyq5ppump/top_holders | 2026-12-08T18:41:13.937Z | `2804dc1dcd70c5e5...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/Ai66LHZG9MCzg1WKdawwqduVAXpNDUuV8M3uyq5ppump/pools?page=1 | 2026-12-08T18:41:14.158Z | `29eb84eab176017f...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/HMzvsEEmtzHhvZNw9uwbaG85HCTmFnkbhzUx16cy7ca3/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-08T18:41:14.287Z | `132fcff27209328a...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-08T18:41:14.320Z | `0dea7808407277d8...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `d897b313f58cc9ea7966341baf5383d07f9da30ee3ca836e27f407ff9dec6f8c`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
