# Due-diligence memo: Bitcoiner (BITCOINER)

Mint `CiYjMv6g6QvsAExDtdpcHPraCcZPRNu28Fad4ekEETCH` on Solana. Generated 2026-12-07T09:58:39.894Z by Receipts 0.1.0.

**Verdict: HIGH RISK** (policy `receipts-policy/1`; this is a data screen, not investment advice).

Bitcoiner (BITCOINER) trades at $0.0002192 [E01] with $27.8K [E01] of DEX liquidity and $4.57M [E01] of 24h volume. FDV is $217.8K [E01], so liquidity covers 12.76% [E01] of it. The top 10 of 3,493 [E02] holders own 26.64% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06].

## Findings

- **HIGH** DEX liquidity is below $50,000. (DEX liquidity, all pools: $27.8K [E01])
- **MEDIUM** 24h volume is more than 10x the pool liquidity: heavy churn, bots or wash trading are likely. (24h volume / liquidity: 164.55x [E01]; 24h DEX volume: $4.57M [E01]; DEX liquidity, all pools: $27.8K [E01])
- **MEDIUM** Oldest pool is younger than 3 days: no trading history to judge. (Oldest listed pool age: 0.4 days [E04])

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | Bitcoiner (BITCOINER) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.0002192 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $217.8K | [E01] | data.attributes.fdv_usd |
| Market cap | n/a | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $27.8K | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $4.57M | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 993,830,127.66 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | not listed | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 164.55x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 12.76% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 60.3/100 | [E02] | data.attributes.gt_score |
| Holder count | 3,493 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 26.64% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | n/a | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | unknown | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | unknown | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 10.11% | [E03] | holders[0].percentage |
| Largest holder address | GjEKrkpqLEyWAH8spViksbdXsQBJA3tBsihwih4MEbNn | [E03] | holders[0].address |
| Pools on first page | 20 | [E04] | len(data) |
| Deepest pool | BITCOINER / WBTC on pumpswap (GjEKrkpqLEyWAH8spViksbdXsQBJA3tBsihwih4MEbNn) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $43.8K | [E04] | max reserve_in_usd |
| Oldest listed pool age | 0.4 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Daily candles available (deepest pool) | 1 | [E05] | len(ohlcv_list) |
| Token program (Solana) | spl-token-2022 | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 992,306,248 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | metadataPointer, tokenMetadata | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | Coingecko unknown | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | Coingecko unknown | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.15% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/CiYjMv6g6QvsAExDtdpcHPraCcZPRNu28Fad4ekEETCH | 2026-12-07T09:58:20.537Z | `4e8be5180fa2789f...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/CiYjMv6g6QvsAExDtdpcHPraCcZPRNu28Fad4ekEETCH/info | 2026-12-07T09:58:20.702Z | `573c56a9044b71c5...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/CiYjMv6g6QvsAExDtdpcHPraCcZPRNu28Fad4ekEETCH/top_holders | 2026-12-07T09:58:20.796Z | `cb9300a77b2d0f0b...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/CiYjMv6g6QvsAExDtdpcHPraCcZPRNu28Fad4ekEETCH/pools?page=1 | 2026-12-07T09:58:20.984Z | `99ec595755470e44...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/GjEKrkpqLEyWAH8spViksbdXsQBJA3tBsihwih4MEbNn/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-07T09:58:21.115Z | `71bc62d5ee3aff68...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-07T09:58:21.270Z | `7ead341d040e6c34...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `5fe2e9349988b0109527364573ab22d62823e096817b496ff110aaceb13a094f`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
