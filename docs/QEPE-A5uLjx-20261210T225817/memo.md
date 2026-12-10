# Due-diligence memo: Quantum Pepe (QEPE)

Mint `A5uLjxNRJEJeR7gUGYGJJePXkFC6Wijq7neJnh3s5AaL` on Solana. Generated 2026-12-10T22:58:17.510Z by Receipts 0.1.0.

**Verdict: HIGH RISK** (policy `receipts-policy/1`; this is a data screen, not investment advice).

Quantum Pepe (QEPE) trades at $0.0003987 [E01] with $44.5K [E01] of DEX liquidity and $7.78M [E01] of 24h volume. FDV is $385.2K [E01], so liquidity covers 11.55% [E01] of it. The top 10 of n/a [E02] holders own n/a [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06]. Over the last 2 daily closes the price moved 241.45% [E05] with a max drawdown of 0.00% [E05].

## Findings

- **HIGH** DEX liquidity is below $50,000. (DEX liquidity, all pools: $44.5K [E01])
- **MEDIUM** 24h volume is more than 10x the pool liquidity: heavy churn, bots or wash trading are likely. (24h volume / liquidity: 174.90x [E01]; 24h DEX volume: $7.78M [E01]; DEX liquidity, all pools: $44.5K [E01])
- **MEDIUM** Oldest pool is younger than 3 days: no trading history to judge. (Oldest listed pool age: 1.0 days [E04])
- **MEDIUM** Pools disagree on price by more than 5%. (Price spread across pools >= $10K liquidity: 7.57% [E04])

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | Quantum Pepe (QEPE) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.0003987 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $385.2K | [E01] | data.attributes.fdv_usd |
| Market cap | n/a | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $44.5K | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $7.78M | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 966,066,099.31 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | not listed | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 174.90x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 11.55% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 57.7/100 | [E02] | data.attributes.gt_score |
| Holder count | n/a | [E02] | data.attributes.holders.count |
| Top 10 holders' share | n/a | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | 0.00% | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | unknown | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | unknown | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Pools on first page | 20 | [E04] | len(data) |
| Deepest pool | QEPE / WBTC on pumpswap (ctAdHpqLb6XFdKMjhKHRnv28uP6pe3f66ABUDv7CKhG) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $82.2K | [E04] | max reserve_in_usd |
| Oldest listed pool age | 1.0 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Price spread across pools >= $10K liquidity | 7.57% | [E04] | (max - min) / min of the token's USD price (base or quote side) over pools with reserve >= $10K |
| Daily candles available (deepest pool) | 2 | [E05] | len(ohlcv_list) |
| Price change over 2 daily closes | 241.45% | [E05] | last close / first close - 1 |
| Max drawdown in window | 0.00% | [E05] | max over t of 1 - close_t / running peak |
| Daily volatility (stdev of log returns) | 0.00% | [E05] | sample stdev of ln(close_t / close_t-1) |
| Token program (Solana) | spl-token-2022 | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 966,053,520.65 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | metadataPointer, tokenMetadata | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | Coingecko unknown | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | Coingecko unknown | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.00% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/A5uLjxNRJEJeR7gUGYGJJePXkFC6Wijq7neJnh3s5AaL | 2026-12-10T22:57:58.085Z | `f1c3032f45445c01...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/A5uLjxNRJEJeR7gUGYGJJePXkFC6Wijq7neJnh3s5AaL/info | 2026-12-10T22:57:58.228Z | `7ced04629b518c43...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/A5uLjxNRJEJeR7gUGYGJJePXkFC6Wijq7neJnh3s5AaL/top_holders | 2026-12-10T22:57:58.332Z | `d1a76c83bf917fa5...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/A5uLjxNRJEJeR7gUGYGJJePXkFC6Wijq7neJnh3s5AaL/pools?page=1 | 2026-12-10T22:57:58.551Z | `0dd32b761fd18186...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/ctAdHpqLb6XFdKMjhKHRnv28uP6pe3f66ABUDv7CKhG/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-10T22:57:58.676Z | `904eaab00cc754f4...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-10T22:57:58.844Z | `a4fa4060fe0a3740...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `1553929dc0c7cc9b6a4daf513e5690eeeb067f22b8a5ca3ad6a675c790a00b1a`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
