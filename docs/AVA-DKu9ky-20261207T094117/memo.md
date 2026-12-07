# Due-diligence memo: Ava AI (AVA)

Mint `DKu9kykSfbN5LBfFXtNNDPaX35o4Fv6vJ9FKk7pZpump` on Solana. Generated 2026-12-07T09:41:17.122Z by Receipts 0.1.0.

**Verdict: CAUTION** (policy `receipts-policy/1`; this is a data screen, not investment advice).

Ava AI (AVA) trades at $0.008378 [E01] with $773.6K [E01] of DEX liquidity and $9.81M [E01] of 24h volume. FDV is $8.37M [E01], so liquidity covers 9.24% [E01] of it. The top 10 of 47,758 [E02] holders own 77.01% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06]. Over the last 31 daily closes the price moved 32.33% [E05] with a max drawdown of 33.90% [E05].

## Findings

- **MEDIUM** 24h volume is more than 10x the pool liquidity: heavy churn, bots or wash trading are likely. (24h volume / liquidity: 12.68x [E01]; 24h DEX volume: $9.81M [E01]; DEX liquidity, all pools: $773.6K [E01])
- **MEDIUM** Pools disagree on price by more than 5%. (Price spread across pools >= $10K liquidity: 3524.80% [E04])
- **MEDIUM** Top 10 holders own more than 50% of supply (may include locks, vesting or exchange wallets: check the addresses). (Top 10 holders' share: 77.01% [E02]; Largest holder address: 9ZPsRWGkukYeWg2Z7eZ8NaTBZ1DSuBUVzLcGQWZgE4Y4 [E03])

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | Ava AI (AVA) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.008378 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $8.37M | [E01] | data.attributes.fdv_usd |
| Market cap | $8.37M | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $773.6K | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $9.81M | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 999,189,782.75 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | ava-ai | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 12.68x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 9.24% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 79.0/100 | [E02] | data.attributes.gt_score |
| Holder count | 47,758 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 77.01% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | 0.00% | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | no | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | no | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 17.35% | [E03] | holders[0].percentage |
| Largest holder address | 9ZPsRWGkukYeWg2Z7eZ8NaTBZ1DSuBUVzLcGQWZgE4Y4 | [E03] | holders[0].address |
| Pools on first page | 20 | [E04] | len(data) |
| Deepest pool | AVA / SOL on raydium (GjvW8JQSpKG5ogjyD3zozfaeJSShTajS5ZFrexT8L12k) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $1.01M | [E04] | max reserve_in_usd |
| Oldest listed pool age | 753.6 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Price spread across pools >= $10K liquidity | 3524.80% | [E04] | (max - min) / min of the token's USD price (base or quote side) over pools with reserve >= $10K |
| Daily candles available (deepest pool) | 31 | [E05] | len(ohlcv_list) |
| Price change over 31 daily closes | 32.33% | [E05] | last close / first close - 1 |
| Max drawdown in window | 33.90% | [E05] | max over t of 1 - close_t / running peak |
| Daily volatility (stdev of log returns) | 10.28% | [E05] | sample stdev of ln(close_t / close_t-1) |
| Token program (Solana) | spl-token | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 999,189,782.75 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | none | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | agree | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | agree | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.00% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/DKu9kykSfbN5LBfFXtNNDPaX35o4Fv6vJ9FKk7pZpump | 2026-12-07T09:40:57.595Z | `0a01759d3ff8c54c...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/DKu9kykSfbN5LBfFXtNNDPaX35o4Fv6vJ9FKk7pZpump/info | 2026-12-07T09:40:57.780Z | `557091d9ee2816f8...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/DKu9kykSfbN5LBfFXtNNDPaX35o4Fv6vJ9FKk7pZpump/top_holders | 2026-12-07T09:40:57.937Z | `72ca8ea2b1acca16...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/DKu9kykSfbN5LBfFXtNNDPaX35o4Fv6vJ9FKk7pZpump/pools?page=1 | 2026-12-07T09:40:58.221Z | `723929fb1eccd244...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/GjvW8JQSpKG5ogjyD3zozfaeJSShTajS5ZFrexT8L12k/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-07T09:40:58.700Z | `ec1860e618e665b0...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-07T09:40:58.768Z | `2d5c3ecdf9f5706f...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `006f9f7e2ede153f7b26b948322ded385ff0c00b9ef5b69ce9ce263bdd7c6c77`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
