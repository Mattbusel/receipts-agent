# Due-diligence memo: TwoStrangers (TWO)

Mint `7jHGjfwer6d7eMjvPuHJdxpRxsQk7TDZ7BxVyHEFpump` on Solana. Generated 2026-12-18T12:56:24.889Z by Receipts 0.1.0.

**Verdict: CAUTION** (policy `receipts-policy/1`; this is a data screen, not investment advice).

TwoStrangers (TWO) trades at $0.002223 [E01] with $105.7K [E01] of DEX liquidity and $1.29M [E01] of 24h volume. FDV is $2.13M [E01], so liquidity covers 4.96% [E01] of it. The top 10 of 12,657 [E02] holders own 19.19% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06]. Over the last 10 daily closes the price moved 263.32% [E05] with a max drawdown of 54.66% [E05].

## Findings

- **MEDIUM** 24h volume is more than 10x the pool liquidity: heavy churn, bots or wash trading are likely. (24h volume / liquidity: 12.24x [E01]; 24h DEX volume: $1.29M [E01]; DEX liquidity, all pools: $105.7K [E01])
- **MEDIUM** DEX liquidity is below $250,000. (DEX liquidity, all pools: $105.7K [E01])
- **MEDIUM** Pools disagree on price by more than 5%. (Price spread across pools >= $10K liquidity: 87.67% [E04])
- **MEDIUM** Price fell more than 50% from its peak inside the window. (Max drawdown in window: 54.66% [E05]; Price change over 10 daily closes: 263.32% [E05])

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | TwoStrangers (TWO) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.002223 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $2.13M | [E01] | data.attributes.fdv_usd |
| Market cap | $2.13M | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $105.7K | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $1.29M | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 958,931,348.7 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | twostrangers | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 12.24x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 4.96% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 89.1/100 | [E02] | data.attributes.gt_score |
| Holder count | 12,657 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 19.19% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | 0.02% | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | no | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | no | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 3.30% | [E03] | holders[0].percentage |
| Largest holder address | 9BMzTpSo4URse1oN666pmexhdjpU1vA5p7LtroCFQdLU | [E03] | holders[0].address |
| Pools on first page | 20 | [E04] | len(data) |
| Deepest pool | TWO / SOL on meteora (cC5kYKLWpD1nmCwvb8YGtZjqNuyAbe58b8HeuZiAuJV) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $154.4K | [E04] | max reserve_in_usd |
| Oldest listed pool age | 9.0 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Price spread across pools >= $10K liquidity | 87.67% | [E04] | (max - min) / min of the token's USD price (base or quote side) over pools with reserve >= $10K |
| Daily candles available (deepest pool) | 10 | [E05] | len(ohlcv_list) |
| Price change over 10 daily closes | 263.32% | [E05] | last close / first close - 1 |
| Max drawdown in window | 54.66% | [E05] | max over t of 1 - close_t / running peak |
| Daily volatility (stdev of log returns) | 38.47% | [E05] | sample stdev of ln(close_t / close_t-1) |
| Token program (Solana) | spl-token-2022 | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 958,931,348.7 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | metadataPointer, tokenMetadata | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | agree | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | agree | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.00% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/7jHGjfwer6d7eMjvPuHJdxpRxsQk7TDZ7BxVyHEFpump | 2026-12-18T12:56:05.692Z | `7030fab22c7d32fc...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/7jHGjfwer6d7eMjvPuHJdxpRxsQk7TDZ7BxVyHEFpump/info | 2026-12-18T12:56:05.870Z | `01c90a5e684b8d97...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/7jHGjfwer6d7eMjvPuHJdxpRxsQk7TDZ7BxVyHEFpump/top_holders | 2026-12-18T12:56:06.012Z | `4bcb19998120eb03...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/7jHGjfwer6d7eMjvPuHJdxpRxsQk7TDZ7BxVyHEFpump/pools?page=1 | 2026-12-18T12:56:06.218Z | `a9ce88a61e6da93e...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/cC5kYKLWpD1nmCwvb8YGtZjqNuyAbe58b8HeuZiAuJV/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-18T12:56:06.406Z | `48112942a466e890...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-18T12:56:06.503Z | `8df35004b98d5bb6...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `3d441ba8ea689cd268db7a1477364ec3db332a88eb2c5edb3ee022964bf5011b`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
