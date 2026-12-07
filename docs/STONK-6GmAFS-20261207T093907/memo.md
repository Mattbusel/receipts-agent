# Due-diligence memo: STONK (STONK)

Mint `6GmAFSYs4gk3FDao5FzzySQpPZaWsa4rUJHacpMpUNgx` on Solana. Generated 2026-12-07T09:39:07.571Z by Receipts 0.1.0.

**Verdict: CAUTION** (policy `receipts-policy/1`; this is a data screen, not investment advice).

STONK (STONK) trades at $0.04850 [E01] with $2.41M [E01] of DEX liquidity and $3.40M [E01] of 24h volume. FDV is $36.85M [E01], so liquidity covers 6.53% [E01] of it. The top 10 of 115,752 [E02] holders own 21.30% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06]. Over the last 31 daily closes the price moved -29.79% [E05] with a max drawdown of 56.51% [E05].

## Findings

- **MEDIUM** Pools disagree on price by more than 5%. (Price spread across pools >= $10K liquidity: 5.57% [E04])
- **MEDIUM** Price fell more than 50% from its peak inside the window. (Max drawdown in window: 56.51% [E05]; Price change over 31 daily closes: -29.79% [E05])

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | STONK (STONK) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.04850 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $36.85M | [E01] | data.attributes.fdv_usd |
| Market cap | $36.85M | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $2.41M | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $3.40M | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 759,731,255.53 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | stonk-3 | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 1.41x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 6.53% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 90.6/100 | [E02] | data.attributes.gt_score |
| Holder count | 115,752 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 21.30% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | 0.00% | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | no | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | no | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 5.85% | [E03] | holders[0].percentage |
| Largest holder address | Beqv6dzTcjV2eodo8RRXCiCcnSYrS1vkQKhfqwHXqeit | [E03] | holders[0].address |
| Pools on first page | 20 | [E04] | len(data) |
| Deepest pool | STONK / SPYx on raydium-clmm (7a8xxAJBELDo6P9dikSYctdw6ce8F4mWr3ahcAD8Ao49) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $887.4K | [E04] | max reserve_in_usd |
| Oldest listed pool age | 136.6 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Price spread across pools >= $10K liquidity | 5.57% | [E04] | (max - min) / min of the token's USD price (base or quote side) over pools with reserve >= $10K |
| Daily candles available (deepest pool) | 31 | [E05] | len(ohlcv_list) |
| Price change over 31 daily closes | -29.79% | [E05] | last close / first close - 1 |
| Max drawdown in window | 56.51% | [E05] | max over t of 1 - close_t / running peak |
| Daily volatility (stdev of log returns) | 15.60% | [E05] | sample stdev of ln(close_t / close_t-1) |
| Token program (Solana) | spl-token | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 759,730,356.55 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | none | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | agree | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | agree | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.00% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/6GmAFSYs4gk3FDao5FzzySQpPZaWsa4rUJHacpMpUNgx | 2026-12-07T09:38:48.767Z | `4acc513c2682c18b...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/6GmAFSYs4gk3FDao5FzzySQpPZaWsa4rUJHacpMpUNgx/info | 2026-12-07T09:38:48.906Z | `07844d6916bfe97c...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/6GmAFSYs4gk3FDao5FzzySQpPZaWsa4rUJHacpMpUNgx/top_holders | 2026-12-07T09:38:49.012Z | `52edacb2d08b4535...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/6GmAFSYs4gk3FDao5FzzySQpPZaWsa4rUJHacpMpUNgx/pools?page=1 | 2026-12-07T09:38:49.224Z | `8dbeeddba591c6ca...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/7a8xxAJBELDo6P9dikSYctdw6ce8F4mWr3ahcAD8Ao49/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-07T09:38:49.379Z | `0a7b37a2216cb771...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-07T09:38:49.413Z | `f472247e22e9f3b4...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `c835f8d6abc610f48c6ee673916e087c51d1bfd67143ac1de398ee4ffcba067a`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
