# Due-diligence memo: Brok (BROK)

Mint `AhEQuwVHmBufqe9kNpsPah7qUEdAx4kETLD4R4R9pump` on Solana. Generated 2026-12-17T06:00:48.496Z by Receipts 0.1.0.

**Verdict: CAUTION** (policy `receipts-policy/1`; this is a data screen, not investment advice).

Brok (BROK) trades at $0.0009424 [E01] with $78.7K [E01] of DEX liquidity and $6.11M [E01] of 24h volume. FDV is $904.2K [E01], so liquidity covers 8.70% [E01] of it. The top 10 of 3,702 [E02] holders own 25.07% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06]. Over the last 5 daily closes the price moved 2971.36% [E05] with a max drawdown of 63.67% [E05].

## Findings

- **MEDIUM** 24h volume is more than 10x the pool liquidity: heavy churn, bots or wash trading are likely. (24h volume / liquidity: 77.71x [E01]; 24h DEX volume: $6.11M [E01]; DEX liquidity, all pools: $78.7K [E01])
- **MEDIUM** DEX liquidity is below $250,000. (DEX liquidity, all pools: $78.7K [E01])
- **MEDIUM** Price fell more than 50% from its peak inside the window. (Max drawdown in window: 63.67% [E05]; Price change over 5 daily closes: 2971.36% [E05])

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | Brok (BROK) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.0009424 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $904.2K | [E01] | data.attributes.fdv_usd |
| Market cap | n/a | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $78.7K | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $6.11M | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 959,436,159.42 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | not listed | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 77.71x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 8.70% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 61.1/100 | [E02] | data.attributes.gt_score |
| Holder count | 3,702 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 25.07% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | 0.00% | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | unknown | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | unknown | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 6.91% | [E03] | holders[0].percentage |
| Largest holder address | GzD1bgpX6H94AEvU1o9TNiZikxbxntJeax3vayXckQep | [E03] | holders[0].address |
| Pools on first page | 20 | [E04] | len(data) |
| Deepest pool | BROK / AgenC on pumpswap (GzD1bgpX6H94AEvU1o9TNiZikxbxntJeax3vayXckQep) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $133.8K | [E04] | max reserve_in_usd |
| Oldest listed pool age | 3.4 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Price spread across pools >= $10K liquidity | 2.64% | [E04] | (max - min) / min of the token's USD price (base or quote side) over pools with reserve >= $10K |
| Daily candles available (deepest pool) | 5 | [E05] | len(ohlcv_list) |
| Price change over 5 daily closes | 2971.36% | [E05] | last close / first close - 1 |
| Max drawdown in window | 63.67% | [E05] | max over t of 1 - close_t / running peak |
| Daily volatility (stdev of log returns) | 217.81% | [E05] | sample stdev of ln(close_t / close_t-1) |
| Token program (Solana) | spl-token-2022 | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 959,229,240.49 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | metadataPointer, tokenMetadata | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | Coingecko unknown | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | Coingecko unknown | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.02% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/AhEQuwVHmBufqe9kNpsPah7qUEdAx4kETLD4R4R9pump | 2026-12-17T06:00:29.104Z | `bc9a71f00b0b2d27...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/AhEQuwVHmBufqe9kNpsPah7qUEdAx4kETLD4R4R9pump/info | 2026-12-17T06:00:29.392Z | `f026fdcf8455c028...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/AhEQuwVHmBufqe9kNpsPah7qUEdAx4kETLD4R4R9pump/top_holders | 2026-12-17T06:00:29.492Z | `3aad1a85a614ae7c...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/AhEQuwVHmBufqe9kNpsPah7qUEdAx4kETLD4R4R9pump/pools?page=1 | 2026-12-17T06:00:29.744Z | `a2936e1241fad061...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/GzD1bgpX6H94AEvU1o9TNiZikxbxntJeax3vayXckQep/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-17T06:00:29.963Z | `4d6828593f385cc1...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-17T06:00:30.053Z | `9818685a853fca95...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `945e31f874a343e01d9a72955b464bb65f0d3b4d6c1179a5bcd1f7bb38938ce5`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
