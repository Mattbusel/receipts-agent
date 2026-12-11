# Due-diligence memo: MOONCAT (MOONCAT)

Mint `HrXVHg2C2ckdaKtVL9N1Ls8BjTi5v9gkV4XhXErcETCH` on Solana. Generated 2026-12-11T15:19:33.180Z by Receipts 0.1.0.

**Verdict: HIGH RISK** (policy `receipts-policy/1`; this is a data screen, not investment advice).

MOONCAT (MOONCAT) trades at $0.0003664 [E01] with $41.2K [E01] of DEX liquidity and $5.90M [E01] of 24h volume. FDV is $360.1K [E01], so liquidity covers 11.44% [E01] of it. The top 10 of 4,748 [E02] holders own 24.49% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06].

## Findings

- **HIGH** DEX liquidity is below $50,000. (DEX liquidity, all pools: $41.2K [E01])
- **MEDIUM** 24h volume is more than 10x the pool liquidity: heavy churn, bots or wash trading are likely. (24h volume / liquidity: 143.35x [E01]; 24h DEX volume: $5.90M [E01]; DEX liquidity, all pools: $41.2K [E01])
- **MEDIUM** Oldest pool is younger than 3 days: no trading history to judge. (Oldest listed pool age: 0.6 days [E04])

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | MOONCAT (MOONCAT) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.0003664 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $360.1K | [E01] | data.attributes.fdv_usd |
| Market cap | n/a | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $41.2K | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $5.90M | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 982,795,630.41 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | not listed | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 143.35x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 11.44% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 65.7/100 | [E02] | data.attributes.gt_score |
| Holder count | 4,748 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 24.49% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | n/a | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | unknown | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | unknown | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 7.97% | [E03] | holders[0].percentage |
| Largest holder address | 1EZ9JtLTgvYYSqkYsmT2ai5EWrd4Ua7Ea7ADy2nN3PH | [E03] | holders[0].address |
| Pools on first page | 20 | [E04] | len(data) |
| Deepest pool | MOONCAT / WBTC on pumpswap (1EZ9JtLTgvYYSqkYsmT2ai5EWrd4Ua7Ea7ADy2nN3PH) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $59.9K | [E04] | max reserve_in_usd |
| Oldest listed pool age | 0.6 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Price spread across pools >= $10K liquidity | 3.77% | [E04] | (max - min) / min of the token's USD price (base or quote side) over pools with reserve >= $10K |
| Daily candles available (deepest pool) | 1 | [E05] | len(ohlcv_list) |
| Token program (Solana) | spl-token-2022 | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 982,795,332.1 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | metadataPointer, tokenMetadata | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | Coingecko unknown | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | Coingecko unknown | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.00% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/HrXVHg2C2ckdaKtVL9N1Ls8BjTi5v9gkV4XhXErcETCH | 2026-12-11T15:19:13.551Z | `9459c5f940ddce7c...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/HrXVHg2C2ckdaKtVL9N1Ls8BjTi5v9gkV4XhXErcETCH/info | 2026-12-11T15:19:13.706Z | `fbbf49fd471f4a46...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/HrXVHg2C2ckdaKtVL9N1Ls8BjTi5v9gkV4XhXErcETCH/top_holders | 2026-12-11T15:19:13.840Z | `a393a0b88c23c896...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/HrXVHg2C2ckdaKtVL9N1Ls8BjTi5v9gkV4XhXErcETCH/pools?page=1 | 2026-12-11T15:19:14.074Z | `183e9231b61dfbd8...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/1EZ9JtLTgvYYSqkYsmT2ai5EWrd4Ua7Ea7ADy2nN3PH/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-11T15:19:14.243Z | `6fb44cde0f53acd5...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-11T15:19:14.413Z | `3ceeee7e75cc5f65...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `f21c90ee16cdfe9cebaa2b057b7c96e16cc30e3c312873fd8e52127175163c10`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
