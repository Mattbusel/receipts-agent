# Due-diligence memo: TwoStrangers (TWO)

Mint `7jHGjfwer6d7eMjvPuHJdxpRxsQk7TDZ7BxVyHEFpump` on Solana. Generated 2026-12-11T15:18:52.313Z by Receipts 0.1.0.

**Verdict: CAUTION** (policy `receipts-policy/1`; this is a data screen, not investment advice).

TwoStrangers (TWO) trades at $0.001099 [E01] with $53.5K [E01] of DEX liquidity and $3.33M [E01] of 24h volume. FDV is $1.05M [E01], so liquidity covers 5.08% [E01] of it. The top 10 of 7,255 [E02] holders own 19.23% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06]. Over the last 3 daily closes the price moved 69.35% [E05] with a max drawdown of 14.86% [E05].

## Findings

- **MEDIUM** 24h volume is more than 10x the pool liquidity: heavy churn, bots or wash trading are likely. (24h volume / liquidity: 62.26x [E01]; 24h DEX volume: $3.33M [E01]; DEX liquidity, all pools: $53.5K [E01])
- **MEDIUM** DEX liquidity is below $250,000. (DEX liquidity, all pools: $53.5K [E01])
- **MEDIUM** Oldest pool is younger than 3 days: no trading history to judge. (Oldest listed pool age: 2.1 days [E04])
- **MEDIUM** Pools disagree on price by more than 5%. (Price spread across pools >= $10K liquidity: 46.76% [E04])

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | TwoStrangers (TWO) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.001099 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $1.05M | [E01] | data.attributes.fdv_usd |
| Market cap | $1.05M | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $53.5K | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $3.33M | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 958,952,185.02 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | twostrangers | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 62.26x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 5.08% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 81.8/100 | [E02] | data.attributes.gt_score |
| Holder count | 7,255 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 19.23% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | 0.04% | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | no | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | no | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 5.18% | [E03] | holders[0].percentage |
| Largest holder address | HdngvFTYVLFETcmv5ND3G3upH4yNR5r6NLyFUJtYD5mo | [E03] | holders[0].address |
| Pools on first page | 20 | [E04] | len(data) |
| Deepest pool | TWO / SOL on pumpswap (HdngvFTYVLFETcmv5ND3G3upH4yNR5r6NLyFUJtYD5mo) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $83.9K | [E04] | max reserve_in_usd |
| Oldest listed pool age | 2.1 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Price spread across pools >= $10K liquidity | 46.76% | [E04] | (max - min) / min of the token's USD price (base or quote side) over pools with reserve >= $10K |
| Daily candles available (deepest pool) | 3 | [E05] | len(ohlcv_list) |
| Price change over 3 daily closes | 69.35% | [E05] | last close / first close - 1 |
| Max drawdown in window | 14.86% | [E05] | max over t of 1 - close_t / running peak |
| Daily volatility (stdev of log returns) | 60.00% | [E05] | sample stdev of ln(close_t / close_t-1) |
| Token program (Solana) | spl-token-2022 | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 958,952,183.02 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | metadataPointer, tokenMetadata | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | agree | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | agree | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.00% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/7jHGjfwer6d7eMjvPuHJdxpRxsQk7TDZ7BxVyHEFpump | 2026-12-11T15:18:32.541Z | `d3337bef02350fc8...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/7jHGjfwer6d7eMjvPuHJdxpRxsQk7TDZ7BxVyHEFpump/info | 2026-12-11T15:18:32.704Z | `146160eb20d2cdd8...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/7jHGjfwer6d7eMjvPuHJdxpRxsQk7TDZ7BxVyHEFpump/top_holders | 2026-12-11T15:18:32.850Z | `a6a990ad319016c8...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/7jHGjfwer6d7eMjvPuHJdxpRxsQk7TDZ7BxVyHEFpump/pools?page=1 | 2026-12-11T15:18:33.076Z | `0860898748cfd2f0...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/HdngvFTYVLFETcmv5ND3G3upH4yNR5r6NLyFUJtYD5mo/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-11T15:18:33.248Z | `f8effbd177a6ca6c...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-11T15:18:33.418Z | `3e8693fca152addd...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `b1de714532bdb7d3dec0ecba87b5ca4a42369e89e27c9411bdb08306074efbef`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
