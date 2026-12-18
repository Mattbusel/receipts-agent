# Due-diligence memo: CatFi (CatFi)

Mint `5AKD6AqoaHxuePTZUfSkiHM6gpCT4tJ6UMrNwDZGpump` on Solana. Generated 2026-12-18T22:08:07.388Z by Receipts 0.1.0.

**Verdict: HIGH RISK** (policy `receipts-policy/1`; this is a data screen, not investment advice).

CatFi (CatFi) trades at $0.00006680 [E01] with $17.0K [E01] of DEX liquidity and $2.46M [E01] of 24h volume. FDV is $66.7K [E01], so liquidity covers 25.42% [E01] of it. The top 10 of 3,034 [E02] holders own 36.99% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06]. Over the last 31 daily closes the price moved 1486.02% [E05] with a max drawdown of 55.40% [E05].

## Findings

- **HIGH** DEX liquidity is below $50,000. (DEX liquidity, all pools: $17.0K [E01])
- **MEDIUM** 24h volume is more than 10x the pool liquidity: heavy churn, bots or wash trading are likely. (24h volume / liquidity: 145.25x [E01]; 24h DEX volume: $2.46M [E01]; DEX liquidity, all pools: $17.0K [E01])
- **MEDIUM** Price fell more than 50% from its peak inside the window. (Max drawdown in window: 55.40% [E05]; Price change over 31 daily closes: 1486.02% [E05])

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | CatFi (CatFi) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.00006680 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $66.7K | [E01] | data.attributes.fdv_usd |
| Market cap | n/a | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $17.0K | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $2.46M | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 998,770,521.14 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | not listed | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 145.25x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 25.42% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 68.1/100 | [E02] | data.attributes.gt_score |
| Holder count | 3,034 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 36.99% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | 0.00% | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | no | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | no | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 16.01% | [E03] | holders[0].percentage |
| Largest holder address | 5Q544fKrFoe6tsEbD7S8EmxGTJYAKtTVhAW5Q5pge4j1 | [E03] | holders[0].address |
| Pools on first page | 14 | [E04] | len(data) |
| Deepest pool | CatFi / SOL on raydium (4CdF2c9ospY2dKKuonv7qgL1iUNMyujVJhcWZmWVz238) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $24.5K | [E04] | max reserve_in_usd |
| Oldest listed pool age | 685.7 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Daily candles available (deepest pool) | 31 | [E05] | len(ohlcv_list) |
| Price change over 31 daily closes | 1486.02% | [E05] | last close / first close - 1 |
| Max drawdown in window | 55.40% | [E05] | max over t of 1 - close_t / running peak |
| Daily volatility (stdev of log returns) | 62.49% | [E05] | sample stdev of ln(close_t / close_t-1) |
| Token program (Solana) | spl-token | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 998,338,345.2 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | none | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | agree | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | agree | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.04% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/5AKD6AqoaHxuePTZUfSkiHM6gpCT4tJ6UMrNwDZGpump | 2026-12-18T22:07:48.411Z | `be6d8e5fbafdf077...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/5AKD6AqoaHxuePTZUfSkiHM6gpCT4tJ6UMrNwDZGpump/info | 2026-12-18T22:07:48.558Z | `b2ff11b201833b86...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/5AKD6AqoaHxuePTZUfSkiHM6gpCT4tJ6UMrNwDZGpump/top_holders | 2026-12-18T22:07:48.680Z | `aad4d36bc9a157f5...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/5AKD6AqoaHxuePTZUfSkiHM6gpCT4tJ6UMrNwDZGpump/pools?page=1 | 2026-12-18T22:07:48.897Z | `02ff54474107b418...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/4CdF2c9ospY2dKKuonv7qgL1iUNMyujVJhcWZmWVz238/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-18T22:07:49.040Z | `e721d07af4d00bdc...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-18T22:07:49.147Z | `5d7b0d261db38365...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `7387d971f7415b912d565af67f07aa4e75d196e1736ed5ea7754e97148ad8cab`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
