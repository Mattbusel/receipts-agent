# Due-diligence memo: Earth (modded) (EARTH)

Mint `HvLwpXgHhy4xJLX7B8wi8KDHr2nrVpqqftzWzMhfpump` on Solana. Generated 2026-12-19T05:24:35.360Z by Receipts 0.1.0.

**Verdict: HIGH RISK** (policy `receipts-policy/1`; this is a data screen, not investment advice).

Earth (modded) (EARTH) trades at $0.0001389 [E01] with $14.2K [E01] of DEX liquidity and $1.39M [E01] of 24h volume. FDV is $125.0K [E01], so liquidity covers 11.38% [E01] of it. The top 10 of 1,280 [E02] holders own 41.51% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06]. Over the last 3 daily closes the price moved 731.05% [E05] with a max drawdown of 31.00% [E05].

## Findings

- **HIGH** DEX liquidity is below $50,000. (DEX liquidity, all pools: $14.2K [E01])
- **MEDIUM** 24h volume is more than 10x the pool liquidity: heavy churn, bots or wash trading are likely. (24h volume / liquidity: 97.68x [E01]; 24h DEX volume: $1.39M [E01]; DEX liquidity, all pools: $14.2K [E01])
- **MEDIUM** Oldest pool is younger than 3 days: no trading history to judge. (Oldest listed pool age: 1.3 days [E04])

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | Earth (modded) (EARTH) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.0001389 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $125.0K | [E01] | data.attributes.fdv_usd |
| Market cap | n/a | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $14.2K | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $1.39M | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 899,432,605.15 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | not listed | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 97.68x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 11.38% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 64.2/100 | [E02] | data.attributes.gt_score |
| Holder count | 1,280 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 41.51% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | 0.00% | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | no | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | no | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 11.12% | [E03] | holders[0].percentage |
| Largest holder address | Fw1FnJGpvtqt5Rq6abqypPyuPyLCKu4j3d8XUqbpPx9A | [E03] | holders[0].address |
| Pools on first page | 20 | [E04] | len(data) |
| Deepest pool | EARTH / SOL on pumpswap (3YpY2LNzeo4cYhFTEL8VvxyU8cot2FaVT3rsDZmgHnpa) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $26.0K | [E04] | max reserve_in_usd |
| Oldest listed pool age | 1.3 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Daily candles available (deepest pool) | 3 | [E05] | len(ohlcv_list) |
| Price change over 3 daily closes | 731.05% | [E05] | last close / first close - 1 |
| Max drawdown in window | 31.00% | [E05] | max over t of 1 - close_t / running peak |
| Daily volatility (stdev of log returns) | 202.21% | [E05] | sample stdev of ln(close_t / close_t-1) |
| Token program (Solana) | spl-token-2022 | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 899,430,654.81 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | metadataPointer, tokenMetadata | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | agree | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | agree | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.00% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/HvLwpXgHhy4xJLX7B8wi8KDHr2nrVpqqftzWzMhfpump | 2026-12-19T05:24:15.889Z | `f74c9b41f693e57c...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/HvLwpXgHhy4xJLX7B8wi8KDHr2nrVpqqftzWzMhfpump/info | 2026-12-19T05:24:16.051Z | `5bd9e7a512e128d1...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/HvLwpXgHhy4xJLX7B8wi8KDHr2nrVpqqftzWzMhfpump/top_holders | 2026-12-19T05:24:16.147Z | `a39380f7048bf473...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/HvLwpXgHhy4xJLX7B8wi8KDHr2nrVpqqftzWzMhfpump/pools?page=1 | 2026-12-19T05:24:16.343Z | `7478c19fed4bcd17...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/3YpY2LNzeo4cYhFTEL8VvxyU8cot2FaVT3rsDZmgHnpa/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-19T05:24:16.759Z | `6a9c0bde7514084d...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-19T05:24:16.916Z | `5e805f8a6daaf6d7...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `8c06658330c1500fbd5829f8255196806dd07441723d4c840e49b652b4ca2912`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
