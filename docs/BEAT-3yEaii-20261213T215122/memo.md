# Due-diligence memo: Heartbeat (BEAT)

Mint `3yEaiiDXzAsvSkEpoksMH6UPMhoMym1bwDTfqyd4pump` on Solana. Generated 2026-12-13T21:51:22.543Z by Receipts 0.1.0.

**Verdict: CAUTION** (policy `receipts-policy/1`; this is a data screen, not investment advice).

Heartbeat (BEAT) trades at $0.0003158 [E01] with $65.0K [E01] of DEX liquidity and $5.98M [E01] of 24h volume. FDV is $293.4K [E01], so liquidity covers 22.15% [E01] of it. The top 10 of 6,885 [E02] holders own 30.95% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06]. Over the last 2 daily closes the price moved -75.15% [E05] with a max drawdown of 75.15% [E05].

## Findings

- **MEDIUM** 24h volume is more than 10x the pool liquidity: heavy churn, bots or wash trading are likely. (24h volume / liquidity: 92.04x [E01]; 24h DEX volume: $5.98M [E01]; DEX liquidity, all pools: $65.0K [E01])
- **MEDIUM** DEX liquidity is below $250,000. (DEX liquidity, all pools: $65.0K [E01])
- **MEDIUM** Oldest pool is younger than 3 days: no trading history to judge. (Oldest listed pool age: 1.7 days [E04])
- **MEDIUM** Price fell more than 50% from its peak inside the window. (Max drawdown in window: 75.15% [E05]; Price change over 2 daily closes: -75.15% [E05])

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | Heartbeat (BEAT) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.0003158 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $293.4K | [E01] | data.attributes.fdv_usd |
| Market cap | n/a | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $65.0K | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $5.98M | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 929,108,145.26 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | not listed | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 92.04x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 22.15% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 79.2/100 | [E02] | data.attributes.gt_score |
| Holder count | 6,885 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 30.95% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | 0.00% | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | no | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | no | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 9.45% | [E03] | holders[0].percentage |
| Largest holder address | 12y22NrWKkEM7evms59xr8VFcBoLu1aqspmtv77DQXv2 | [E03] | holders[0].address |
| Pools on first page | 20 | [E04] | len(data) |
| Deepest pool | BEAT / SOL on pumpswap (12y22NrWKkEM7evms59xr8VFcBoLu1aqspmtv77DQXv2) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $53.0K | [E04] | max reserve_in_usd |
| Oldest listed pool age | 1.7 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Price spread across pools >= $10K liquidity | 0.83% | [E04] | (max - min) / min of the token's USD price (base or quote side) over pools with reserve >= $10K |
| Daily candles available (deepest pool) | 2 | [E05] | len(ohlcv_list) |
| Price change over 2 daily closes | -75.15% | [E05] | last close / first close - 1 |
| Max drawdown in window | 75.15% | [E05] | max over t of 1 - close_t / running peak |
| Daily volatility (stdev of log returns) | 0.00% | [E05] | sample stdev of ln(close_t / close_t-1) |
| Token program (Solana) | spl-token-2022 | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 922,574,224.95 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | metadataPointer, tokenMetadata | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | agree | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | agree | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.71% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/3yEaiiDXzAsvSkEpoksMH6UPMhoMym1bwDTfqyd4pump | 2026-12-13T21:51:03.478Z | `5c5e934e6c36cccc...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/3yEaiiDXzAsvSkEpoksMH6UPMhoMym1bwDTfqyd4pump/info | 2026-12-13T21:51:03.626Z | `7242e6b1c32be0c8...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/3yEaiiDXzAsvSkEpoksMH6UPMhoMym1bwDTfqyd4pump/top_holders | 2026-12-13T21:51:03.749Z | `507b96bcdef17c11...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/3yEaiiDXzAsvSkEpoksMH6UPMhoMym1bwDTfqyd4pump/pools?page=1 | 2026-12-13T21:51:03.953Z | `ce2f6080b05971e2...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/12y22NrWKkEM7evms59xr8VFcBoLu1aqspmtv77DQXv2/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-13T21:51:04.135Z | `9df6245cd2a424d1...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-13T21:51:04.224Z | `3407edb7c9563415...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `4f1cf3133a6c73cf85f064dd29bcf0ea371485b634ab8a942d6e670d82b702e4`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
