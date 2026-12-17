# Due-diligence memo: Skynet (SKYNET)

Mint `2s9ycNwMgVCB4SWtXmTu14w1ospd88MVYZdHLVEHLdVC` on Solana. Generated 2026-12-17T13:20:49.829Z by Receipts 0.1.0.

**Verdict: CAUTION** (policy `receipts-policy/1`; this is a data screen, not investment advice).

Skynet (SKYNET) trades at $0.002164 [E01] with $126.6K [E01] of DEX liquidity and $1.11M [E01] of 24h volume. FDV is $2.16M [E01], so liquidity covers 5.87% [E01] of it. The top 10 of 4,898 [E02] holders own 31.13% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06]. Over the last 31 daily closes the price moved 583.70% [E05] with a max drawdown of 76.96% [E05].

## Findings

- **MEDIUM** DEX liquidity is below $250,000. (DEX liquidity, all pools: $126.6K [E01])
- **MEDIUM** Pools disagree on price by more than 5%. (Price spread across pools >= $10K liquidity: 9.38% [E04])
- **MEDIUM** Price fell more than 50% from its peak inside the window. (Max drawdown in window: 76.96% [E05]; Price change over 31 daily closes: 583.70% [E05])
- **MEDIUM** Token-2022 transfer fee is charged on every transfer. (Transfer fee (Token-2022): 1.00% [E06])

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | Skynet (SKYNET) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.002164 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $2.16M | [E01] | data.attributes.fdv_usd |
| Market cap | n/a | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $126.6K | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $1.11M | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 996,268,290.43 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | not listed | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 8.75x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 5.87% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 64.7/100 | [E02] | data.attributes.gt_score |
| Holder count | 4,898 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 31.13% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | n/a | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | unknown | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | unknown | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 4.24% | [E03] | holders[0].percentage |
| Largest holder address | GpMZbSM2GgvTKHJirzeGfMFoaZ8UR2X7F4v8vHTvxFbL | [E03] | holders[0].address |
| Pools on first page | 20 | [E04] | len(data) |
| Deepest pool | SKYNET / ANTHRP on raydium (FVGTd1d9B14Pru6siQvPaHtAp1qmDKjthZgK6aBoU5r9) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $152.7K | [E04] | max reserve_in_usd |
| Oldest listed pool age | 98.9 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Price spread across pools >= $10K liquidity | 9.38% | [E04] | (max - min) / min of the token's USD price (base or quote side) over pools with reserve >= $10K |
| Daily candles available (deepest pool) | 31 | [E05] | len(ohlcv_list) |
| Price change over 31 daily closes | 583.70% | [E05] | last close / first close - 1 |
| Max drawdown in window | 76.96% | [E05] | max over t of 1 - close_t / running peak |
| Daily volatility (stdev of log returns) | 49.06% | [E05] | sample stdev of ln(close_t / close_t-1) |
| Token program (Solana) | spl-token-2022 | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 996,268,290.17 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | metadataPointer, tokenMetadata, transferFeeConfig | [E06] | parsed.info.extensions[].extension |
| Transfer fee (Token-2022) | 1.00% | [E06] | transferFeeConfig.newerTransferFee.transferFeeBasisPoints / 100 |
| Mint authority: Coingecko vs chain | Coingecko unknown | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | Coingecko unknown | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.00% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/2s9ycNwMgVCB4SWtXmTu14w1ospd88MVYZdHLVEHLdVC | 2026-12-17T13:20:30.921Z | `168f69ce7af370be...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/2s9ycNwMgVCB4SWtXmTu14w1ospd88MVYZdHLVEHLdVC/info | 2026-12-17T13:20:31.081Z | `73189c747ac8c798...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/2s9ycNwMgVCB4SWtXmTu14w1ospd88MVYZdHLVEHLdVC/top_holders | 2026-12-17T13:20:31.190Z | `db712b9b03161079...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/2s9ycNwMgVCB4SWtXmTu14w1ospd88MVYZdHLVEHLdVC/pools?page=1 | 2026-12-17T13:20:31.410Z | `edc9881e344a6c99...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/FVGTd1d9B14Pru6siQvPaHtAp1qmDKjthZgK6aBoU5r9/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-17T13:20:31.589Z | `956abca254037937...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-17T13:20:31.635Z | `877839db22741b5f...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `2b8541c1462b6982cf68e98c40bacd1a0b4bfd91b06800e42f4e547765bd0f36`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
