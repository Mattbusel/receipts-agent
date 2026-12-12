# Due-diligence memo: Quantum Pepe (QEPE)

Mint `A5uLjxNRJEJeR7gUGYGJJePXkFC6Wijq7neJnh3s5AaL` on Solana. Generated 2026-12-12T09:43:52.215Z by Receipts 0.1.0.

**Verdict: HIGH RISK** (policy `receipts-policy/1`; this is a data screen, not investment advice).

Quantum Pepe (QEPE) trades at $0.0002273 [E01] with $27.3K [E01] of DEX liquidity and $556.1K [E01] of 24h volume. FDV is $219.6K [E01], so liquidity covers 12.42% [E01] of it. The top 10 of 3,446 [E02] holders own 30.18% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06]. Over the last 4 daily closes the price moved 94.69% [E05] with a max drawdown of 45.07% [E05].

## Findings

- **HIGH** DEX liquidity is below $50,000. (DEX liquidity, all pools: $27.3K [E01])
- **MEDIUM** 24h volume is more than 10x the pool liquidity: heavy churn, bots or wash trading are likely. (24h volume / liquidity: 20.38x [E01]; 24h DEX volume: $556.1K [E01]; DEX liquidity, all pools: $27.3K [E01])
- **MEDIUM** Oldest pool is younger than 3 days: no trading history to judge. (Oldest listed pool age: 2.4 days [E04])
- **MEDIUM** Pools disagree on price by more than 5%. (Price spread across pools >= $10K liquidity: 471.58% [E04])

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | Quantum Pepe (QEPE) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.0002273 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $219.6K | [E01] | data.attributes.fdv_usd |
| Market cap | n/a | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $27.3K | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $556.1K | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 966,047,547.94 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | quantum-pepe | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 20.38x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 12.42% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 75.6/100 | [E02] | data.attributes.gt_score |
| Holder count | 3,446 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 30.18% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | 0.00% | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | no | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | no | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 11.70% | [E03] | holders[0].percentage |
| Largest holder address | ctAdHpqLb6XFdKMjhKHRnv28uP6pe3f66ABUDv7CKhG | [E03] | holders[0].address |
| Pools on first page | 20 | [E04] | len(data) |
| Deepest pool | QEPE / WBTC on pumpswap (ctAdHpqLb6XFdKMjhKHRnv28uP6pe3f66ABUDv7CKhG) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $50.6K | [E04] | max reserve_in_usd |
| Oldest listed pool age | 2.4 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Price spread across pools >= $10K liquidity | 471.58% | [E04] | (max - min) / min of the token's USD price (base or quote side) over pools with reserve >= $10K |
| Daily candles available (deepest pool) | 4 | [E05] | len(ohlcv_list) |
| Price change over 4 daily closes | 94.69% | [E05] | last close / first close - 1 |
| Max drawdown in window | 45.07% | [E05] | max over t of 1 - close_t / running peak |
| Daily volatility (stdev of log returns) | 86.22% | [E05] | sample stdev of ln(close_t / close_t-1) |
| Token program (Solana) | spl-token-2022 | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 966,047,547.94 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | metadataPointer, tokenMetadata | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | agree | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | agree | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.00% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/A5uLjxNRJEJeR7gUGYGJJePXkFC6Wijq7neJnh3s5AaL | 2026-12-12T09:43:32.925Z | `dc4eea8ad96cdcf9...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/A5uLjxNRJEJeR7gUGYGJJePXkFC6Wijq7neJnh3s5AaL/info | 2026-12-12T09:43:33.046Z | `4cb79f9f6a112ac7...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/A5uLjxNRJEJeR7gUGYGJJePXkFC6Wijq7neJnh3s5AaL/top_holders | 2026-12-12T09:43:33.148Z | `b8fddc5a208b143a...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/A5uLjxNRJEJeR7gUGYGJJePXkFC6Wijq7neJnh3s5AaL/pools?page=1 | 2026-12-12T09:43:33.307Z | `1c6c4223d5508088...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/ctAdHpqLb6XFdKMjhKHRnv28uP6pe3f66ABUDv7CKhG/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-12T09:43:33.441Z | `483e2c4ac33f7e04...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-12T09:43:33.655Z | `4bee36f5b359a597...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `9715ba00c1309da1d50f64d77e99d24962e8bccdb5db3f285a839a77a6b85486`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
