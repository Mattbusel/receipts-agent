# Due-diligence memo: Justice for Liang Jie Cai (LIANG)

Mint `h649hRTwuLGWh68BzEq8EZqburVdLoiX8ckRcV3pump` on Solana. Generated 2026-12-10T03:16:26.134Z by Receipts 0.1.0.

**Verdict: HIGH RISK** (policy `receipts-policy/1`; this is a data screen, not investment advice).

Justice for Liang Jie Cai (LIANG) trades at $0.0001588 [E01] with $19.2K [E01] of DEX liquidity and $461.3K [E01] of 24h volume. FDV is $152.4K [E01], so liquidity covers 12.62% [E01] of it. The top 10 of 1,701 [E02] holders own 27.86% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06]. Over the last 8 daily closes the price moved 3790.76% [E05] with a max drawdown of 58.40% [E05].

## Findings

- **HIGH** DEX liquidity is below $50,000. (DEX liquidity, all pools: $19.2K [E01])
- **MEDIUM** 24h volume is more than 10x the pool liquidity: heavy churn, bots or wash trading are likely. (24h volume / liquidity: 23.98x [E01]; 24h DEX volume: $461.3K [E01]; DEX liquidity, all pools: $19.2K [E01])
- **MEDIUM** Price fell more than 50% from its peak inside the window. (Max drawdown in window: 58.40% [E05]; Price change over 8 daily closes: 3790.76% [E05])

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | Justice for Liang Jie Cai (LIANG) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.0001588 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $152.4K | [E01] | data.attributes.fdv_usd |
| Market cap | $152.4K | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $19.2K | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $461.3K | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 959,468,989.17 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | justice-for-liang-jie-cai | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 23.98x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 12.62% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 68.9/100 | [E02] | data.attributes.gt_score |
| Holder count | 1,701 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 27.86% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | 0.14% | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | no | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | no | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 11.02% | [E03] | holders[0].percentage |
| Largest holder address | J7SLUMCEDcFBZiXsJs2LzxNMhsW7Na4ywKEVLqyVhqvi | [E03] | holders[0].address |
| Pools on first page | 20 | [E04] | len(data) |
| Deepest pool | LIANG / SOL on pumpswap (J7SLUMCEDcFBZiXsJs2LzxNMhsW7Na4ywKEVLqyVhqvi) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $30.6K | [E04] | max reserve_in_usd |
| Oldest listed pool age | 7.2 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Daily candles available (deepest pool) | 8 | [E05] | len(ohlcv_list) |
| Price change over 8 daily closes | 3790.76% | [E05] | last close / first close - 1 |
| Max drawdown in window | 58.40% | [E05] | max over t of 1 - close_t / running peak |
| Daily volatility (stdev of log returns) | 86.50% | [E05] | sample stdev of ln(close_t / close_t-1) |
| Token program (Solana) | spl-token-2022 | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 959,468,989.17 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | metadataPointer, tokenMetadata | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | agree | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | agree | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.00% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/h649hRTwuLGWh68BzEq8EZqburVdLoiX8ckRcV3pump | 2026-12-10T03:16:06.697Z | `4db8311430e2cc43...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/h649hRTwuLGWh68BzEq8EZqburVdLoiX8ckRcV3pump/info | 2026-12-10T03:16:06.870Z | `b7b5d6e88674e974...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/h649hRTwuLGWh68BzEq8EZqburVdLoiX8ckRcV3pump/top_holders | 2026-12-10T03:16:07.050Z | `296c76c6743e7291...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/h649hRTwuLGWh68BzEq8EZqburVdLoiX8ckRcV3pump/pools?page=1 | 2026-12-10T03:16:07.393Z | `0f20cc8b5aae01e2...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/J7SLUMCEDcFBZiXsJs2LzxNMhsW7Na4ywKEVLqyVhqvi/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-10T03:16:07.579Z | `1a249782de33c06d...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-10T03:16:07.689Z | `2fb9fdf47eae4988...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `f434bd3e91ac6ad9738eb5749f4328f6a34e461a22185bfdd908e05902b8c90e`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
