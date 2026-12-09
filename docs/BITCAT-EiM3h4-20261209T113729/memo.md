# Due-diligence memo: Bitcoin Cat (BITCAT)

Mint `EiM3h4mnZR9xuWysArnUSJoR577gWNxDfY2QLFTYpump` on Solana. Generated 2026-12-09T11:37:29.735Z by Receipts 0.1.0.

**Verdict: HIGH RISK** (policy `receipts-policy/1`; this is a data screen, not investment advice).

Bitcoin Cat (BITCAT) trades at $0.0002973 [E01] with $20.4K [E01] of DEX liquidity and $1.50M [E01] of 24h volume. FDV is $295.4K [E01], so liquidity covers 6.90% [E01] of it. The top 10 of 3,738 [E02] holders own 9.98% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06]. Over the last 2 daily closes the price moved -5.16% [E05] with a max drawdown of 5.16% [E05].

## Findings

- **HIGH** DEX liquidity is below $50,000. (DEX liquidity, all pools: $20.4K [E01])
- **MEDIUM** 24h volume is more than 10x the pool liquidity: heavy churn, bots or wash trading are likely. (24h volume / liquidity: 73.63x [E01]; 24h DEX volume: $1.50M [E01]; DEX liquidity, all pools: $20.4K [E01])
- **MEDIUM** Oldest pool is younger than 3 days: no trading history to judge. (Oldest listed pool age: 0.5 days [E04])

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | Bitcoin Cat (BITCAT) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.0002973 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $295.4K | [E01] | data.attributes.fdv_usd |
| Market cap | n/a | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $20.4K | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $1.50M | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 993,608,395.98 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | not listed | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 73.63x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 6.90% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 74.5/100 | [E02] | data.attributes.gt_score |
| Holder count | 3,738 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 9.98% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | 0.00% | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | no | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | no | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 6.92% | [E03] | holders[0].percentage |
| Largest holder address | SwXRqtT7AwkwfVJSrHKcXXbeHY8GX9J89Ciqyb2aSp8 | [E03] | holders[0].address |
| Pools on first page | 2 | [E04] | len(data) |
| Deepest pool | BITCAT / SOL on pumpswap (SwXRqtT7AwkwfVJSrHKcXXbeHY8GX9J89Ciqyb2aSp8) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $38.8K | [E04] | max reserve_in_usd |
| Oldest listed pool age | 0.5 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Daily candles available (deepest pool) | 2 | [E05] | len(ohlcv_list) |
| Price change over 2 daily closes | -5.16% | [E05] | last close / first close - 1 |
| Max drawdown in window | 5.16% | [E05] | max over t of 1 - close_t / running peak |
| Daily volatility (stdev of log returns) | 0.00% | [E05] | sample stdev of ln(close_t / close_t-1) |
| Token program (Solana) | spl-token-2022 | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 993,608,395.98 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | metadataPointer, tokenMetadata | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | agree | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | agree | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.00% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/EiM3h4mnZR9xuWysArnUSJoR577gWNxDfY2QLFTYpump | 2026-12-09T11:37:10.809Z | `c6e3d95a3b2a5d94...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/EiM3h4mnZR9xuWysArnUSJoR577gWNxDfY2QLFTYpump/info | 2026-12-09T11:37:10.947Z | `cdd003f0d100ff41...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/EiM3h4mnZR9xuWysArnUSJoR577gWNxDfY2QLFTYpump/top_holders | 2026-12-09T11:37:11.059Z | `f73632b5e3c5c551...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/EiM3h4mnZR9xuWysArnUSJoR577gWNxDfY2QLFTYpump/pools?page=1 | 2026-12-09T11:37:11.181Z | `e4ad16b54d7eb002...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/SwXRqtT7AwkwfVJSrHKcXXbeHY8GX9J89Ciqyb2aSp8/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-09T11:37:11.311Z | `1f9655b728d52a2c...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-09T11:37:11.394Z | `3fbe963caee72bcb...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `ca2100661e39b7b63ad6b5c7ee8d98f0bba48307fa95c26d8fca012582ea3a19`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
