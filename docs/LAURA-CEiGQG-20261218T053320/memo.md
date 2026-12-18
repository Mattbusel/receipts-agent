# Due-diligence memo: Laura Sats (LAURA)

Mint `CEiGQGYpAtgP6X6RSusNg17UBEAYgWBnzsNegLyTETCH` on Solana. Generated 2026-12-18T05:33:20.955Z by Receipts 0.1.0.

**Verdict: CAUTION** (policy `receipts-policy/1`; this is a data screen, not investment advice).

Laura Sats (LAURA) trades at $0.001787 [E01] with $108.6K [E01] of DEX liquidity and $1.43M [E01] of 24h volume. FDV is $1.64M [E01], so liquidity covers 6.61% [E01] of it. The top 10 of 3,239 [E02] holders own 25.53% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06]. Over the last 14 daily closes the price moved 83249.52% [E05] with a max drawdown of 51.17% [E05].

## Findings

- **MEDIUM** 24h volume is more than 10x the pool liquidity: heavy churn, bots or wash trading are likely. (24h volume / liquidity: 13.18x [E01]; 24h DEX volume: $1.43M [E01]; DEX liquidity, all pools: $108.6K [E01])
- **MEDIUM** DEX liquidity is below $250,000. (DEX liquidity, all pools: $108.6K [E01])
- **MEDIUM** Pools disagree on price by more than 5%. (Price spread across pools >= $10K liquidity: 23.25% [E04])
- **MEDIUM** Price fell more than 50% from its peak inside the window. (Max drawdown in window: 51.17% [E05]; Price change over 14 daily closes: 83249.52% [E05])

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | Laura Sats (LAURA) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.001787 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $1.64M | [E01] | data.attributes.fdv_usd |
| Market cap | $1.64M | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $108.6K | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $1.43M | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 919,572,092.1 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | laura-sats | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 13.18x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 6.61% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 64.3/100 | [E02] | data.attributes.gt_score |
| Holder count | 3,239 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 25.53% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | n/a | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | unknown | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | unknown | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 4.10% | [E03] | holders[0].percentage |
| Largest holder address | 8XaK2NrSqHPvKPEAGb8emmzZn9iRQ2QPcxDcqT8picfW | [E03] | holders[0].address |
| Pools on first page | 20 | [E04] | len(data) |
| Deepest pool | LAURA / WBTC on pumpswap (8XaK2NrSqHPvKPEAGb8emmzZn9iRQ2QPcxDcqT8picfW) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $132.6K | [E04] | max reserve_in_usd |
| Oldest listed pool age | 12.5 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Price spread across pools >= $10K liquidity | 23.25% | [E04] | (max - min) / min of the token's USD price (base or quote side) over pools with reserve >= $10K |
| Daily candles available (deepest pool) | 14 | [E05] | len(ohlcv_list) |
| Price change over 14 daily closes | 83249.52% | [E05] | last close / first close - 1 |
| Max drawdown in window | 51.17% | [E05] | max over t of 1 - close_t / running peak |
| Daily volatility (stdev of log returns) | 95.87% | [E05] | sample stdev of ln(close_t / close_t-1) |
| Token program (Solana) | spl-token-2022 | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 919,572,087.12 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | metadataPointer, tokenMetadata | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | Coingecko unknown | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | Coingecko unknown | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.00% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/CEiGQGYpAtgP6X6RSusNg17UBEAYgWBnzsNegLyTETCH | 2026-12-18T05:33:01.709Z | `41dd4d4a89477d08...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/CEiGQGYpAtgP6X6RSusNg17UBEAYgWBnzsNegLyTETCH/info | 2026-12-18T05:33:01.862Z | `b8da6721df987bb6...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/CEiGQGYpAtgP6X6RSusNg17UBEAYgWBnzsNegLyTETCH/top_holders | 2026-12-18T05:33:01.981Z | `3d502bbe710af27d...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/CEiGQGYpAtgP6X6RSusNg17UBEAYgWBnzsNegLyTETCH/pools?page=1 | 2026-12-18T05:33:02.346Z | `afb18aecb3e473c8...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/8XaK2NrSqHPvKPEAGb8emmzZn9iRQ2QPcxDcqT8picfW/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-18T05:33:02.644Z | `30dc184fea980b97...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-18T05:33:02.688Z | `13a88d52bf904dc0...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `a48f7c23624e635c2c47c876d0be51c76e26855827b616941e691971a002815e`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
