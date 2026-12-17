# Due-diligence memo: jelly-my-jelly (jellyjelly)

Mint `FeR8VBqNRSUD5NtXAj2n3j1dAHkZHfyDktKuLXD4pump` on Solana. Generated 2026-12-17T22:12:39.824Z by Receipts 0.1.0.

**Verdict: HIGH RISK** (policy `receipts-policy/1`; this is a data screen, not investment advice).

jelly-my-jelly (jellyjelly) trades at $0.06684 [E01] with $2.45M [E01] of DEX liquidity and $3.28M [E01] of 24h volume. FDV is $66.84M [E01], so liquidity covers 3.66% [E01] of it. The top 10 of 33,944 [E02] holders own 87.99% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06]. Over the last 31 daily closes the price moved 70.07% [E05] with a max drawdown of 27.78% [E05].

## Findings

- **HIGH** Top 10 holders own more than 80% of supply. (Top 10 holders' share: 87.99% [E02])
- **MEDIUM** Pools disagree on price by more than 5%. (Price spread across pools >= $10K liquidity: 295.99% [E04])

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | jelly-my-jelly (jellyjelly) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.06684 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $66.84M | [E01] | data.attributes.fdv_usd |
| Market cap | $66.84M | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $2.45M | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $3.28M | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 999,965,967.7 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | jelly-my-jelly | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 1.34x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 3.66% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 89.6/100 | [E02] | data.attributes.gt_score |
| Holder count | 33,944 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 87.99% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | 1.85% | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | no | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | no | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 41.27% | [E03] | holders[0].percentage |
| Largest holder address | CLNEVwuSAiGsvPtE74yLhda4beNfd8qfZXVKkUcAJZDL | [E03] | holders[0].address |
| Pools on first page | 20 | [E04] | len(data) |
| Deepest pool | jellyjelly / SOL on raydium (3bC2e2RxcfvF9oP22LvbaNsVwoS2T98q6ErCRoayQYdq) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $4.17M | [E04] | max reserve_in_usd |
| Oldest listed pool age | 686.9 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Price spread across pools >= $10K liquidity | 295.99% | [E04] | (max - min) / min of the token's USD price (base or quote side) over pools with reserve >= $10K |
| Daily candles available (deepest pool) | 31 | [E05] | len(ohlcv_list) |
| Price change over 31 daily closes | 70.07% | [E05] | last close / first close - 1 |
| Max drawdown in window | 27.78% | [E05] | max over t of 1 - close_t / running peak |
| Daily volatility (stdev of log returns) | 10.03% | [E05] | sample stdev of ln(close_t / close_t-1) |
| Token program (Solana) | spl-token | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 999,965,967.7 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | none | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | agree | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | agree | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.00% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/FeR8VBqNRSUD5NtXAj2n3j1dAHkZHfyDktKuLXD4pump | 2026-12-17T22:12:20.335Z | `bad3700eb5ceb35c...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/FeR8VBqNRSUD5NtXAj2n3j1dAHkZHfyDktKuLXD4pump/info | 2026-12-17T22:12:20.496Z | `707c533d8e3aa72e...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/FeR8VBqNRSUD5NtXAj2n3j1dAHkZHfyDktKuLXD4pump/top_holders | 2026-12-17T22:12:20.615Z | `b8104a91ad6569aa...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/FeR8VBqNRSUD5NtXAj2n3j1dAHkZHfyDktKuLXD4pump/pools?page=1 | 2026-12-17T22:12:20.805Z | `2caca640cff32d90...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/3bC2e2RxcfvF9oP22LvbaNsVwoS2T98q6ErCRoayQYdq/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-17T22:12:20.956Z | `c294402291607c85...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-17T22:12:21.120Z | `72be86a3da0e5c17...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `0abb7ddcf46734a58ee10410a79ac7b294696eb17d87f198fd2e3a177a51271e`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
