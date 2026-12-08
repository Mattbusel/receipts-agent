# Due-diligence memo: Justice For Poppy (Poppy)

Mint `6SjiDj8z9BrMdUCiYAYbJ4pqGM2ofpgWpKd8fuTG1qu8` on Solana. Generated 2026-12-08T02:13:14.244Z by Receipts 0.1.0.

**Verdict: HIGH RISK** (policy `receipts-policy/1`; this is a data screen, not investment advice).

Justice For Poppy (Poppy) trades at $0.0003526 [E01] with $28.1K [E01] of DEX liquidity and $2.52M [E01] of 24h volume. FDV is $352.6K [E01], so liquidity covers 7.98% [E01] of it. The top 10 of 2,437 [E02] holders own 26.52% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06]. Over the last 2 daily closes the price moved 23.48% [E05] with a max drawdown of 0.00% [E05].

## Findings

- **HIGH** DEX liquidity is below $50,000. (DEX liquidity, all pools: $28.1K [E01])
- **MEDIUM** 24h volume is more than 10x the pool liquidity: heavy churn, bots or wash trading are likely. (24h volume / liquidity: 89.65x [E01]; 24h DEX volume: $2.52M [E01]; DEX liquidity, all pools: $28.1K [E01])
- **MEDIUM** Coingecko's supply differs from the chain by more than 1%. (Supply difference: Coingecko vs chain: 3.93% [E01][E06]; Total supply (Coingecko): 1,000,000,000 [E01]; Supply (Solana mint account): 962,181,505.56 [E06])
- **MEDIUM** Oldest pool is younger than 3 days: no trading history to judge. (Oldest listed pool age: 0.4 days [E04])

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | Justice For Poppy (Poppy) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.0003526 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $352.6K | [E01] | data.attributes.fdv_usd |
| Market cap | n/a | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $28.1K | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $2.52M | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 1,000,000,000 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | not listed | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 89.65x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 7.98% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 70.6/100 | [E02] | data.attributes.gt_score |
| Holder count | 2,437 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 26.52% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | 0.00% | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | no | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | no | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 5.45% | [E03] | holders[0].percentage |
| Largest holder address | GR2Fb1RPzX6xqwFEx1TF3hNAuckDhxvG21Vqf2yNz5JL | [E03] | holders[0].address |
| Pools on first page | 20 | [E04] | len(data) |
| Deepest pool | Poppy / SOL on pumpswap (GR2Fb1RPzX6xqwFEx1TF3hNAuckDhxvG21Vqf2yNz5JL) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $43.5K | [E04] | max reserve_in_usd |
| Oldest listed pool age | 0.4 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Price spread across pools >= $10K liquidity | 4.91% | [E04] | (max - min) / min of the token's USD price (base or quote side) over pools with reserve >= $10K |
| Daily candles available (deepest pool) | 2 | [E05] | len(ohlcv_list) |
| Price change over 2 daily closes | 23.48% | [E05] | last close / first close - 1 |
| Max drawdown in window | 0.00% | [E05] | max over t of 1 - close_t / running peak |
| Daily volatility (stdev of log returns) | 0.00% | [E05] | sample stdev of ln(close_t / close_t-1) |
| Token program (Solana) | spl-token-2022 | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 962,181,505.56 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | metadataPointer, tokenMetadata | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | agree | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | agree | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 3.93% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/6SjiDj8z9BrMdUCiYAYbJ4pqGM2ofpgWpKd8fuTG1qu8 | 2026-12-08T02:12:54.951Z | `eaada33ea968f919...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/6SjiDj8z9BrMdUCiYAYbJ4pqGM2ofpgWpKd8fuTG1qu8/info | 2026-12-08T02:12:55.067Z | `3a72f3589ec890f1...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/6SjiDj8z9BrMdUCiYAYbJ4pqGM2ofpgWpKd8fuTG1qu8/top_holders | 2026-12-08T02:12:55.163Z | `91e827892e6b5b56...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/6SjiDj8z9BrMdUCiYAYbJ4pqGM2ofpgWpKd8fuTG1qu8/pools?page=1 | 2026-12-08T02:12:55.422Z | `206e2c22365fdd4f...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/GR2Fb1RPzX6xqwFEx1TF3hNAuckDhxvG21Vqf2yNz5JL/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-08T02:12:55.612Z | `b99b69e176cfc074...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-08T02:12:55.732Z | `9d86c347e85d306d...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `331e0934a82677a9bb5ce5c6ab7cc8f4f53f550ed0d47ea1d2fd383125b0315e`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
