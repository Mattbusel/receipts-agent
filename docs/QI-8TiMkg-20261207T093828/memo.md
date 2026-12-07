# Due-diligence memo: Quantum Inu (QI)

Mint `8TiMkgvsrat9tM2esko8zVTt99LZLpefUM4SnZaziXaQ` on Solana. Generated 2026-12-07T09:38:28.888Z by Receipts 0.1.0.

**Verdict: CAUTION** (policy `receipts-policy/1`; this is a data screen, not investment advice).

Quantum Inu (QI) trades at $0.0008602 [E01] with $61.6K [E01] of DEX liquidity and $633.2K [E01] of 24h volume. FDV is $819.4K [E01], so liquidity covers 7.52% [E01] of it. The top 10 of 10,253 [E02] holders own 24.65% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06]. Over the last 31 daily closes the price moved 598.20% [E05] with a max drawdown of 64.01% [E05].

## Findings

- **MEDIUM** 24h volume is more than 10x the pool liquidity: heavy churn, bots or wash trading are likely. (24h volume / liquidity: 10.27x [E01]; 24h DEX volume: $633.2K [E01]; DEX liquidity, all pools: $61.6K [E01])
- **MEDIUM** DEX liquidity is below $250,000. (DEX liquidity, all pools: $61.6K [E01])
- **MEDIUM** Pools disagree on price by more than 5%. (Price spread across pools >= $10K liquidity: 84.36% [E04])
- **MEDIUM** Price fell more than 50% from its peak inside the window. (Max drawdown in window: 64.01% [E05]; Price change over 31 daily closes: 598.20% [E05])

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | Quantum Inu (QI) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.0008602 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $819.4K | [E01] | data.attributes.fdv_usd |
| Market cap | $819.4K | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $61.6K | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $633.2K | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 952,605,709.21 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | quantum-inu-2 | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 10.27x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 7.52% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 86.0/100 | [E02] | data.attributes.gt_score |
| Holder count | 10,253 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 24.65% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | 0.00% | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | no | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | no | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 6.40% | [E03] | holders[0].percentage |
| Largest holder address | cb4GFRgEitfu5qtxfRMiqzsaVPwgbD3HEor4cs2jFpn | [E03] | holders[0].address |
| Pools on first page | 20 | [E04] | len(data) |
| Deepest pool | QI / SOL on pumpswap (cb4GFRgEitfu5qtxfRMiqzsaVPwgbD3HEor4cs2jFpn) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $103.4K | [E04] | max reserve_in_usd |
| Oldest listed pool age | 59.2 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Price spread across pools >= $10K liquidity | 84.36% | [E04] | (max - min) / min of the token's USD price (base or quote side) over pools with reserve >= $10K |
| Daily candles available (deepest pool) | 31 | [E05] | len(ohlcv_list) |
| Price change over 31 daily closes | 598.20% | [E05] | last close / first close - 1 |
| Max drawdown in window | 64.01% | [E05] | max over t of 1 - close_t / running peak |
| Daily volatility (stdev of log returns) | 49.22% | [E05] | sample stdev of ln(close_t / close_t-1) |
| Token program (Solana) | spl-token-2022 | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 952,605,709.21 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | metadataPointer, tokenMetadata | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | agree | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | agree | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.00% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/8TiMkgvsrat9tM2esko8zVTt99LZLpefUM4SnZaziXaQ | 2026-12-07T09:38:10.036Z | `b006fc1fb2bdfdcc...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/8TiMkgvsrat9tM2esko8zVTt99LZLpefUM4SnZaziXaQ/info | 2026-12-07T09:38:10.206Z | `e50646f16837d265...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/8TiMkgvsrat9tM2esko8zVTt99LZLpefUM4SnZaziXaQ/top_holders | 2026-12-07T09:38:10.307Z | `e1c0759ea9f3f045...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/8TiMkgvsrat9tM2esko8zVTt99LZLpefUM4SnZaziXaQ/pools?page=1 | 2026-12-07T09:38:10.499Z | `e039f29f5d378343...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/cb4GFRgEitfu5qtxfRMiqzsaVPwgbD3HEor4cs2jFpn/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-07T09:38:10.690Z | `04a2a9f724ee3900...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-07T09:38:10.721Z | `c9da1a5d0a1e6cc4...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `2949860b0e1107ffdb2d4bb9873457f332c2fddb178fa4f3e5454d1ebd422bb2`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
