# Due-diligence memo: Achi (Achi)

Mint `7vyEg5W8vQhk9fnu6TzXvTfmSncfdiWKjVWFxB4Fpump` on Solana. Generated 2026-12-16T21:11:55.257Z by Receipts 0.1.0.

**Verdict: HIGH RISK** (policy `receipts-policy/1`; this is a data screen, not investment advice).

Achi (Achi) trades at $0.0002703 [E01] with $28.6K [E01] of DEX liquidity and $5.74M [E01] of 24h volume. FDV is $260.1K [E01], so liquidity covers 11.00% [E01] of it. The top 10 of 4,400 [E02] holders own 23.63% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06].

## Findings

- **HIGH** DEX liquidity is below $50,000. (DEX liquidity, all pools: $28.6K [E01])
- **MEDIUM** 24h volume is more than 10x the pool liquidity: heavy churn, bots or wash trading are likely. (24h volume / liquidity: 200.41x [E01]; 24h DEX volume: $5.74M [E01]; DEX liquidity, all pools: $28.6K [E01])
- **MEDIUM** Oldest pool is younger than 3 days: no trading history to judge. (Oldest listed pool age: 0.7 days [E04])
- **MEDIUM** Pools disagree on price by more than 5%. (Price spread across pools >= $10K liquidity: 119.54% [E04])

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | Achi (Achi) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.0002703 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $260.1K | [E01] | data.attributes.fdv_usd |
| Market cap | n/a | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $28.6K | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $5.74M | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 962,341,345.3 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | not listed | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 200.41x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 11.00% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 70.6/100 | [E02] | data.attributes.gt_score |
| Holder count | 4,400 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 23.63% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | 0.00% | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | no | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | no | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 7.83% | [E03] | holders[0].percentage |
| Largest holder address | FXKT46S6or8Y9UgFoEBCHNfRZZH5rqGzFcWmgcMEwthw | [E03] | holders[0].address |
| Pools on first page | 20 | [E04] | len(data) |
| Deepest pool | Achi / SOL on pumpswap (FXKT46S6or8Y9UgFoEBCHNfRZZH5rqGzFcWmgcMEwthw) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $37.5K | [E04] | max reserve_in_usd |
| Oldest listed pool age | 0.7 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Price spread across pools >= $10K liquidity | 119.54% | [E04] | (max - min) / min of the token's USD price (base or quote side) over pools with reserve >= $10K |
| Daily candles available (deepest pool) | 1 | [E05] | len(ohlcv_list) |
| Token program (Solana) | spl-token-2022 | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 962,302,843.53 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | metadataPointer, tokenMetadata | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | agree | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | agree | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.00% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/7vyEg5W8vQhk9fnu6TzXvTfmSncfdiWKjVWFxB4Fpump | 2026-12-16T21:11:36.385Z | `b827106d6d1f9d24...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/7vyEg5W8vQhk9fnu6TzXvTfmSncfdiWKjVWFxB4Fpump/info | 2026-12-16T21:11:36.529Z | `e8dd87a46cdafc1a...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/7vyEg5W8vQhk9fnu6TzXvTfmSncfdiWKjVWFxB4Fpump/top_holders | 2026-12-16T21:11:36.643Z | `d481be5371e497fa...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/7vyEg5W8vQhk9fnu6TzXvTfmSncfdiWKjVWFxB4Fpump/pools?page=1 | 2026-12-16T21:11:36.829Z | `4d3754e257838d34...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/FXKT46S6or8Y9UgFoEBCHNfRZZH5rqGzFcWmgcMEwthw/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-16T21:11:36.972Z | `1211a635813605a0...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-16T21:11:37.026Z | `f479c87a8656ea65...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `3d6a62d3c18f6463ad46dc829e9bb117bb1536eaba3a5516e8b3ebddbb36bb60`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
