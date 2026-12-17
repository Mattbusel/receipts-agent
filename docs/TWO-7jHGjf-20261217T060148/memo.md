# Due-diligence memo: TwoStrangers (TWO)

Mint `7jHGjfwer6d7eMjvPuHJdxpRxsQk7TDZ7BxVyHEFpump` on Solana. Generated 2026-12-17T06:01:48.819Z by Receipts 0.1.0.

**Verdict: CAUTION** (policy `receipts-policy/1`; this is a data screen, not investment advice).

TwoStrangers (TWO) trades at $0.002602 [E01] with $132.5K [E01] of DEX liquidity and $2.69M [E01] of 24h volume. FDV is $2.50M [E01], so liquidity covers 5.31% [E01] of it. The top 10 of 13,244 [E02] holders own 18.59% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06]. Over the last 9 daily closes the price moved 311.77% [E05] with a max drawdown of 37.81% [E05].

## Findings

- **MEDIUM** 24h volume is more than 10x the pool liquidity: heavy churn, bots or wash trading are likely. (24h volume / liquidity: 20.33x [E01]; 24h DEX volume: $2.69M [E01]; DEX liquidity, all pools: $132.5K [E01])
- **MEDIUM** DEX liquidity is below $250,000. (DEX liquidity, all pools: $132.5K [E01])
- **MEDIUM** Pools disagree on price by more than 5%. (Price spread across pools >= $10K liquidity: 60.86% [E04])

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | TwoStrangers (TWO) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.002602 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $2.50M | [E01] | data.attributes.fdv_usd |
| Market cap | $2.50M | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $132.5K | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $2.69M | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 958,932,070.57 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | twostrangers | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 20.33x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 5.31% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 81.1/100 | [E02] | data.attributes.gt_score |
| Holder count | 13,244 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 18.59% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | 0.03% | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | no | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | no | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 3.30% | [E03] | holders[0].percentage |
| Largest holder address | 9BMzTpSo4URse1oN666pmexhdjpU1vA5p7LtroCFQdLU | [E03] | holders[0].address |
| Pools on first page | 20 | [E04] | len(data) |
| Deepest pool | TWO / SOL on meteora (cC5kYKLWpD1nmCwvb8YGtZjqNuyAbe58b8HeuZiAuJV) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $189.9K | [E04] | max reserve_in_usd |
| Oldest listed pool age | 7.7 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Price spread across pools >= $10K liquidity | 60.86% | [E04] | (max - min) / min of the token's USD price (base or quote side) over pools with reserve >= $10K |
| Daily candles available (deepest pool) | 9 | [E05] | len(ohlcv_list) |
| Price change over 9 daily closes | 311.77% | [E05] | last close / first close - 1 |
| Max drawdown in window | 37.81% | [E05] | max over t of 1 - close_t / running peak |
| Daily volatility (stdev of log returns) | 35.81% | [E05] | sample stdev of ln(close_t / close_t-1) |
| Token program (Solana) | spl-token-2022 | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 958,931,794.99 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | metadataPointer, tokenMetadata | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | agree | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | agree | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.00% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/7jHGjfwer6d7eMjvPuHJdxpRxsQk7TDZ7BxVyHEFpump | 2026-12-17T06:01:29.366Z | `418ce27ffdbead17...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/7jHGjfwer6d7eMjvPuHJdxpRxsQk7TDZ7BxVyHEFpump/info | 2026-12-17T06:01:29.701Z | `d8c6c18c4b720ffe...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/7jHGjfwer6d7eMjvPuHJdxpRxsQk7TDZ7BxVyHEFpump/top_holders | 2026-12-17T06:01:29.838Z | `22ed6103f02e09f1...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/7jHGjfwer6d7eMjvPuHJdxpRxsQk7TDZ7BxVyHEFpump/pools?page=1 | 2026-12-17T06:01:30.003Z | `bfd307d9ccf82d01...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/cC5kYKLWpD1nmCwvb8YGtZjqNuyAbe58b8HeuZiAuJV/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-17T06:01:30.271Z | `6a89afb824fcb317...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-17T06:01:30.358Z | `8d5b92caa2ac2dda...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `e97707f57440966d828ad2e0988969cea57d8e72909233c1de91023c9041b452`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
