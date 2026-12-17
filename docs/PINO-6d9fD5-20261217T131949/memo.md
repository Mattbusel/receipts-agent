# Due-diligence memo: Pino (PINO)

Mint `6d9fD5SxvN4DAG4SHQD8pebm8TM6XeSbYezPDjdapump` on Solana. Generated 2026-12-17T13:19:49.912Z by Receipts 0.1.0.

**Verdict: CAUTION** (policy `receipts-policy/1`; this is a data screen, not investment advice).

Pino (PINO) trades at $0.003534 [E01] with $96.3K [E01] of DEX liquidity and $1.08M [E01] of 24h volume. FDV is $3.25M [E01], so liquidity covers 2.96% [E01] of it. The top 10 of 2,470 [E02] holders own 24.30% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06]. Over the last 31 daily closes the price moved 965.71% [E05] with a max drawdown of 41.38% [E05].

## Findings

- **MEDIUM** 24h volume is more than 10x the pool liquidity: heavy churn, bots or wash trading are likely. (24h volume / liquidity: 11.16x [E01]; 24h DEX volume: $1.08M [E01]; DEX liquidity, all pools: $96.3K [E01])
- **MEDIUM** DEX liquidity is below $250,000. (DEX liquidity, all pools: $96.3K [E01])
- **MEDIUM** Pools disagree on price by more than 5%. (Price spread across pools >= $10K liquidity: 46.43% [E04])

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | Pino (PINO) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.003534 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $3.25M | [E01] | data.attributes.fdv_usd |
| Market cap | n/a | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $96.3K | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $1.08M | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 919,008,919.56 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | not listed | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 11.16x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 2.96% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 80.3/100 | [E02] | data.attributes.gt_score |
| Holder count | 2,470 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 24.30% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | 0.00% | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | no | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | no | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 5.41% | [E03] | holders[0].percentage |
| Largest holder address | FfayUPUnVuvRbKv6aA5yMWJ3y39xmAj4dNQvwpovnZci | [E03] | holders[0].address |
| Pools on first page | 20 | [E04] | len(data) |
| Deepest pool | PINO / SOL on pumpswap (BHKyty1uDDxSwAkhkefn8ZwNQZjfQrmC672D2UW874dD) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $143.7K | [E04] | max reserve_in_usd |
| Oldest listed pool age | 78.7 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Price spread across pools >= $10K liquidity | 46.43% | [E04] | (max - min) / min of the token's USD price (base or quote side) over pools with reserve >= $10K |
| Daily candles available (deepest pool) | 31 | [E05] | len(ohlcv_list) |
| Price change over 31 daily closes | 965.71% | [E05] | last close / first close - 1 |
| Max drawdown in window | 41.38% | [E05] | max over t of 1 - close_t / running peak |
| Daily volatility (stdev of log returns) | 22.72% | [E05] | sample stdev of ln(close_t / close_t-1) |
| Token program (Solana) | spl-token-2022 | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 919,008,919.42 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | metadataPointer, tokenMetadata | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | agree | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | agree | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.00% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/6d9fD5SxvN4DAG4SHQD8pebm8TM6XeSbYezPDjdapump | 2026-12-17T13:19:30.781Z | `403ed7197f639e14...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/6d9fD5SxvN4DAG4SHQD8pebm8TM6XeSbYezPDjdapump/info | 2026-12-17T13:19:30.977Z | `67da5f74ff187188...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/6d9fD5SxvN4DAG4SHQD8pebm8TM6XeSbYezPDjdapump/top_holders | 2026-12-17T13:19:31.083Z | `3448a50e85a669b4...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/6d9fD5SxvN4DAG4SHQD8pebm8TM6XeSbYezPDjdapump/pools?page=1 | 2026-12-17T13:19:31.321Z | `40a96abe3ddedcf4...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/BHKyty1uDDxSwAkhkefn8ZwNQZjfQrmC672D2UW874dD/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-17T13:19:31.477Z | `8eaf4515fe6845d5...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-17T13:19:31.540Z | `cfde20319a6f817b...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `11d4fd141aa5707a97905d85e43fbde3958f69866d9387543ae66f6ba5db0aa5`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
