# Due-diligence memo: Brok (BROK)

Mint `2eqFvLZTCUNxNPSKVdcpjFPuudvP44fHSQVJHyVgETCH` on Solana. Generated 2026-12-17T13:20:10.036Z by Receipts 0.1.0.

**Verdict: HIGH RISK** (policy `receipts-policy/1`; this is a data screen, not investment advice).

Brok (BROK) trades at $0.0001090 [E01] with $20.9K [E01] of DEX liquidity and $2.00M [E01] of 24h volume. FDV is $106.0K [E01], so liquidity covers 19.67% [E01] of it. The top 10 of 5,750 [E02] holders own 39.42% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06]. Over the last 6 daily closes the price moved 1066.79% [E05] with a max drawdown of 95.14% [E05].

## Findings

- **HIGH** DEX liquidity is below $50,000. (DEX liquidity, all pools: $20.9K [E01])
- **MEDIUM** 24h volume is more than 10x the pool liquidity: heavy churn, bots or wash trading are likely. (24h volume / liquidity: 96.06x [E01]; 24h DEX volume: $2.00M [E01]; DEX liquidity, all pools: $20.9K [E01])
- **MEDIUM** Price fell more than 50% from its peak inside the window. (Max drawdown in window: 95.14% [E05]; Price change over 6 daily closes: 1066.79% [E05])

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | Brok (BROK) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.0001090 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $106.0K | [E01] | data.attributes.fdv_usd |
| Market cap | n/a | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $20.9K | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $2.00M | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 972,187,772.85 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | not listed | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 96.06x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 19.67% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 64.7/100 | [E02] | data.attributes.gt_score |
| Holder count | 5,750 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 39.42% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | n/a | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | unknown | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | unknown | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 16.84% | [E03] | holders[0].percentage |
| Largest holder address | 2hAZAsB63kGThF2BvhoMxoSUGWk8mvkdWudVXGNLLKQ4 | [E03] | holders[0].address |
| Pools on first page | 20 | [E04] | len(data) |
| Deepest pool | BROK / WBTC on pumpswap (2hAZAsB63kGThF2BvhoMxoSUGWk8mvkdWudVXGNLLKQ4) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $35.9K | [E04] | max reserve_in_usd |
| Oldest listed pool age | 5.2 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Daily candles available (deepest pool) | 6 | [E05] | len(ohlcv_list) |
| Price change over 6 daily closes | 1066.79% | [E05] | last close / first close - 1 |
| Max drawdown in window | 95.14% | [E05] | max over t of 1 - close_t / running peak |
| Daily volatility (stdev of log returns) | 239.08% | [E05] | sample stdev of ln(close_t / close_t-1) |
| Token program (Solana) | spl-token-2022 | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 972,179,500.76 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | metadataPointer, tokenMetadata | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | Coingecko unknown | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | Coingecko unknown | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.00% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/2eqFvLZTCUNxNPSKVdcpjFPuudvP44fHSQVJHyVgETCH | 2026-12-17T13:19:51.007Z | `ba1d6205b3a96017...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/2eqFvLZTCUNxNPSKVdcpjFPuudvP44fHSQVJHyVgETCH/info | 2026-12-17T13:19:51.169Z | `0c6d8506d8004d0f...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/2eqFvLZTCUNxNPSKVdcpjFPuudvP44fHSQVJHyVgETCH/top_holders | 2026-12-17T13:19:51.280Z | `0a9d08383fb64dff...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/2eqFvLZTCUNxNPSKVdcpjFPuudvP44fHSQVJHyVgETCH/pools?page=1 | 2026-12-17T13:19:51.459Z | `0a7850be3372ee6e...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/2hAZAsB63kGThF2BvhoMxoSUGWk8mvkdWudVXGNLLKQ4/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-17T13:19:51.638Z | `d3e82b7e0fd80ea4...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-17T13:19:51.731Z | `443ac68bdc8a7d0d...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `3fa4499b830a9882986560dcaeb30088b6c7b4a21aed3b90629519d9aa2302ca`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
