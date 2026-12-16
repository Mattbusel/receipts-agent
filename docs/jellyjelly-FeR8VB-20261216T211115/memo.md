# Due-diligence memo: jelly-my-jelly (jellyjelly)

Mint `FeR8VBqNRSUD5NtXAj2n3j1dAHkZHfyDktKuLXD4pump` on Solana. Generated 2026-12-16T21:11:15.435Z by Receipts 0.1.0.

**Verdict: HIGH RISK** (policy `receipts-policy/1`; this is a data screen, not investment advice).

jelly-my-jelly (jellyjelly) trades at $0.06773 [E01] with $2.38M [E01] of DEX liquidity and $3.85M [E01] of 24h volume. FDV is $67.73M [E01], so liquidity covers 3.52% [E01] of it. The top 10 of 33,907 [E02] holders own 87.93% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06]. Over the last 31 daily closes the price moved 64.31% [E05] with a max drawdown of 28.52% [E05].

## Findings

- **HIGH** Top 10 holders own more than 80% of supply. (Top 10 holders' share: 87.93% [E02])
- **MEDIUM** Pools disagree on price by more than 5%. (Price spread across pools >= $10K liquidity: 306.45% [E04])

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | jelly-my-jelly (jellyjelly) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.06773 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $67.73M | [E01] | data.attributes.fdv_usd |
| Market cap | $67.73M | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $2.38M | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $3.85M | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 999,965,969.37 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | jelly-my-jelly | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 1.62x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 3.52% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 89.6/100 | [E02] | data.attributes.gt_score |
| Holder count | 33,907 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 87.93% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | 1.85% | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | no | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | no | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 38.09% | [E03] | holders[0].percentage |
| Largest holder address | CLNEVwuSAiGsvPtE74yLhda4beNfd8qfZXVKkUcAJZDL | [E03] | holders[0].address |
| Pools on first page | 20 | [E04] | len(data) |
| Deepest pool | jellyjelly / SOL on raydium (3bC2e2RxcfvF9oP22LvbaNsVwoS2T98q6ErCRoayQYdq) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $4.05M | [E04] | max reserve_in_usd |
| Oldest listed pool age | 685.9 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Price spread across pools >= $10K liquidity | 306.45% | [E04] | (max - min) / min of the token's USD price (base or quote side) over pools with reserve >= $10K |
| Daily candles available (deepest pool) | 31 | [E05] | len(ohlcv_list) |
| Price change over 31 daily closes | 64.31% | [E05] | last close / first close - 1 |
| Max drawdown in window | 28.52% | [E05] | max over t of 1 - close_t / running peak |
| Daily volatility (stdev of log returns) | 10.15% | [E05] | sample stdev of ln(close_t / close_t-1) |
| Token program (Solana) | spl-token | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 999,965,967.73 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | none | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | agree | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | agree | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.00% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/FeR8VBqNRSUD5NtXAj2n3j1dAHkZHfyDktKuLXD4pump | 2026-12-16T21:10:56.431Z | `27d2e52dc1a9ceba...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/FeR8VBqNRSUD5NtXAj2n3j1dAHkZHfyDktKuLXD4pump/info | 2026-12-16T21:10:56.574Z | `9cc3bdbad9c586d2...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/FeR8VBqNRSUD5NtXAj2n3j1dAHkZHfyDktKuLXD4pump/top_holders | 2026-12-16T21:10:56.704Z | `52d2730812441e60...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/FeR8VBqNRSUD5NtXAj2n3j1dAHkZHfyDktKuLXD4pump/pools?page=1 | 2026-12-16T21:10:56.894Z | `374c1ae2b3fa7e83...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/3bC2e2RxcfvF9oP22LvbaNsVwoS2T98q6ErCRoayQYdq/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-16T21:10:57.112Z | `f0949cbbb425ab30...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-16T21:10:57.182Z | `0f18e54a4848f010...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `1aeab3f68d672f19c204cd10033241644527b37d99ad77059f2f4f16e9244fe0`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
