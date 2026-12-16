# Due-diligence memo: Brok (BROK)

Mint `2eqFvLZTCUNxNPSKVdcpjFPuudvP44fHSQVJHyVgETCH` on Solana. Generated 2026-12-16T08:40:47.346Z by Receipts 0.1.0.

**Verdict: CAUTION** (policy `receipts-policy/1`; this is a data screen, not investment advice).

Brok (BROK) trades at $0.003676 [E01] with $113.1K [E01] of DEX liquidity and $3.30M [E01] of 24h volume. FDV is $3.57M [E01], so liquidity covers 3.16% [E01] of it. The top 10 of 6,817 [E02] holders own 21.11% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06]. Over the last 4 daily closes the price moved 549.25% [E05] with a max drawdown of 0.00% [E05].

## Findings

- **MEDIUM** 24h volume is more than 10x the pool liquidity: heavy churn, bots or wash trading are likely. (24h volume / liquidity: 29.15x [E01]; 24h DEX volume: $3.30M [E01]; DEX liquidity, all pools: $113.1K [E01])
- **MEDIUM** DEX liquidity is below $250,000. (DEX liquidity, all pools: $113.1K [E01])

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | Brok (BROK) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.003676 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $3.57M | [E01] | data.attributes.fdv_usd |
| Market cap | n/a | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $113.1K | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $3.30M | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 972,193,938.87 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | not listed | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 29.15x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 3.16% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 73.0/100 | [E02] | data.attributes.gt_score |
| Holder count | 6,817 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 21.11% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | n/a | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | unknown | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | unknown | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 5.25% | [E03] | holders[0].percentage |
| Largest holder address | CBKJmhjDp7mxBYGAFWxCaPjD2BSJWpb4nQqnLd7rhSaM | [E03] | holders[0].address |
| Pools on first page | 20 | [E04] | len(data) |
| Deepest pool | BROK / SOL on meteora (APARbQkbrwWGKiihLvJeepgWddVAe9ZFjCt1deXwpZsE) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $290.3K | [E04] | max reserve_in_usd |
| Oldest listed pool age | 4.0 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Price spread across pools >= $10K liquidity | 0.77% | [E04] | (max - min) / min of the token's USD price (base or quote side) over pools with reserve >= $10K |
| Daily candles available (deepest pool) | 4 | [E05] | len(ohlcv_list) |
| Price change over 4 daily closes | 549.25% | [E05] | last close / first close - 1 |
| Max drawdown in window | 0.00% | [E05] | max over t of 1 - close_t / running peak |
| Daily volatility (stdev of log returns) | 41.91% | [E05] | sample stdev of ln(close_t / close_t-1) |
| Token program (Solana) | spl-token-2022 | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 972,192,972.03 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | metadataPointer, tokenMetadata | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | Coingecko unknown | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | Coingecko unknown | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.00% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/2eqFvLZTCUNxNPSKVdcpjFPuudvP44fHSQVJHyVgETCH | 2026-12-16T08:40:27.984Z | `17255505526129e3...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/2eqFvLZTCUNxNPSKVdcpjFPuudvP44fHSQVJHyVgETCH/info | 2026-12-16T08:40:28.110Z | `ff2b89fef789f422...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/2eqFvLZTCUNxNPSKVdcpjFPuudvP44fHSQVJHyVgETCH/top_holders | 2026-12-16T08:40:28.215Z | `767c95bade3d160e...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/2eqFvLZTCUNxNPSKVdcpjFPuudvP44fHSQVJHyVgETCH/pools?page=1 | 2026-12-16T08:40:28.402Z | `369fed02f27b4b0c...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/APARbQkbrwWGKiihLvJeepgWddVAe9ZFjCt1deXwpZsE/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-16T08:40:28.549Z | `5ab0e5109a52f43a...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-16T08:40:28.676Z | `435c98faf1ce0b38...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `28fb4ecfb4087078e42ec64edc1154eed1f84da5c1c1d458607b3a7801c4352c`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
