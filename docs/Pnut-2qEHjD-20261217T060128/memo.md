# Due-diligence memo: Peanut the Squirrel (Pnut)

Mint `2qEHjDLDLbuBgRYvsxhc5D6uDWAivNFZGan56P1tpump` on Solana. Generated 2026-12-17T06:01:28.533Z by Receipts 0.1.0.

**Verdict: CAUTION** (policy `receipts-policy/1`; this is a data screen, not investment advice).

Peanut the Squirrel (Pnut) trades at $0.007488 [E01] with $1.37M [E01] of DEX liquidity and $3.45M [E01] of 24h volume. FDV is $7.49M [E01], so liquidity covers 18.31% [E01] of it. The top 10 of 79,404 [E02] holders own 65.82% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06]. Over the last 31 daily closes the price moved -74.78% [E05] with a max drawdown of 74.78% [E05].

## Findings

- **MEDIUM** Pools disagree on price by more than 5%. (Price spread across pools >= $10K liquidity: 176.92% [E04])
- **MEDIUM** Price fell more than 50% from its peak inside the window. (Max drawdown in window: 74.78% [E05]; Price change over 31 daily closes: -74.78% [E05])
- **MEDIUM** Top 10 holders own more than 50% of supply (may include locks, vesting or exchange wallets: check the addresses). (Top 10 holders' share: 65.82% [E02]; Largest holder address: 4xLpwxgYuPwPvtQjE94RLS4WZ4aD8NJYYKr2AJk99Qdg [E03])

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | Peanut the Squirrel (Pnut) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.007488 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $7.49M | [E01] | data.attributes.fdv_usd |
| Market cap | $7.49M | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $1.37M | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $3.45M | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 999,837,670.94 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | peanut-the-squirrel | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 2.52x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 18.31% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 79.2/100 | [E02] | data.attributes.gt_score |
| Holder count | 79,404 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 65.82% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | 0.00% | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | no | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | no | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 17.12% | [E03] | holders[0].percentage |
| Largest holder address | 4xLpwxgYuPwPvtQjE94RLS4WZ4aD8NJYYKr2AJk99Qdg | [E03] | holders[0].address |
| Pools on first page | 20 | [E04] | len(data) |
| Deepest pool | Pnut / SOL on raydium (4AZRPNEfCJ7iw28rJu5aUyeQhYcvdcNm8cswyL51AY9i) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $965.9K | [E04] | max reserve_in_usd |
| Oldest listed pool age | 776.6 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Price spread across pools >= $10K liquidity | 176.92% | [E04] | (max - min) / min of the token's USD price (base or quote side) over pools with reserve >= $10K |
| Daily candles available (deepest pool) | 31 | [E05] | len(ohlcv_list) |
| Price change over 31 daily closes | -74.78% | [E05] | last close / first close - 1 |
| Max drawdown in window | 74.78% | [E05] | max over t of 1 - close_t / running peak |
| Daily volatility (stdev of log returns) | 13.48% | [E05] | sample stdev of ln(close_t / close_t-1) |
| Token program (Solana) | spl-token | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 999,837,670.94 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | none | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | agree | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | agree | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.00% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/2qEHjDLDLbuBgRYvsxhc5D6uDWAivNFZGan56P1tpump | 2026-12-17T06:01:09.308Z | `0d6ab70051252d3d...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/2qEHjDLDLbuBgRYvsxhc5D6uDWAivNFZGan56P1tpump/info | 2026-12-17T06:01:09.435Z | `f98df50fa7ed4c92...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/2qEHjDLDLbuBgRYvsxhc5D6uDWAivNFZGan56P1tpump/top_holders | 2026-12-17T06:01:09.550Z | `cad9de37d013aa2d...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/2qEHjDLDLbuBgRYvsxhc5D6uDWAivNFZGan56P1tpump/pools?page=1 | 2026-12-17T06:01:09.791Z | `78875ee15289ecb3...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/4AZRPNEfCJ7iw28rJu5aUyeQhYcvdcNm8cswyL51AY9i/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-17T06:01:09.993Z | `4b69fd18d5704f8e...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-17T06:01:10.069Z | `b3a19125ee8acec1...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `d873868738d1cbc7337a85e69ff8f88ac03be00602fa1a25f324bdda4f39a6e7`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
