# Due-diligence memo: Air Katakana (katakana)

Mint `AtVSWHZKEYJPd4yZxHm6t1WSDiximS88yyGQVkN2pump` on Solana. Generated 2026-12-18T12:57:06.652Z by Receipts 0.1.0.

**Verdict: HIGH RISK** (policy `receipts-policy/1`; this is a data screen, not investment advice).

Air Katakana (katakana) trades at $0.00003321 [E01] with $6.4K [E01] of DEX liquidity and $1.29M [E01] of 24h volume. FDV is $31.5K [E01], so liquidity covers 20.50% [E01] of it. The top 10 of 732 [E02] holders own 35.84% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06]. Over the last 2 daily closes the price moved -62.10% [E05] with a max drawdown of 62.10% [E05].

## Findings

- **HIGH** DEX liquidity is below $50,000. (DEX liquidity, all pools: $6.4K [E01])
- **MEDIUM** 24h volume is more than 10x the pool liquidity: heavy churn, bots or wash trading are likely. (24h volume / liquidity: 200.36x [E01]; 24h DEX volume: $1.29M [E01]; DEX liquidity, all pools: $6.4K [E01])
- **MEDIUM** Oldest pool is younger than 3 days: no trading history to judge. (Oldest listed pool age: 0.6 days [E04])
- **MEDIUM** Price fell more than 50% from its peak inside the window. (Max drawdown in window: 62.10% [E05]; Price change over 2 daily closes: -62.10% [E05])

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | Air Katakana (katakana) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.00003321 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $31.5K | [E01] | data.attributes.fdv_usd |
| Market cap | n/a | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $6.4K | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $1.29M | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 947,086,223.86 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | not listed | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 200.36x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 20.50% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 68.8/100 | [E02] | data.attributes.gt_score |
| Holder count | 732 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 35.84% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | 0.00% | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | no | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | no | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 19.89% | [E03] | holders[0].percentage |
| Largest holder address | 9A5Uk6wwzNtHYqjzSFwiSgjemGQAKj3A3dK5e4g497fv | [E03] | holders[0].address |
| Pools on first page | 13 | [E04] | len(data) |
| Deepest pool | katakana / SOL on pumpswap (9A5Uk6wwzNtHYqjzSFwiSgjemGQAKj3A3dK5e4g497fv) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $12.0K | [E04] | max reserve_in_usd |
| Oldest listed pool age | 0.6 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Daily candles available (deepest pool) | 2 | [E05] | len(ohlcv_list) |
| Price change over 2 daily closes | -62.10% | [E05] | last close / first close - 1 |
| Max drawdown in window | 62.10% | [E05] | max over t of 1 - close_t / running peak |
| Daily volatility (stdev of log returns) | 0.00% | [E05] | sample stdev of ln(close_t / close_t-1) |
| Token program (Solana) | spl-token | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 947,059,104.88 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | none | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | agree | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | agree | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.00% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/AtVSWHZKEYJPd4yZxHm6t1WSDiximS88yyGQVkN2pump | 2026-12-18T12:56:46.466Z | `e461da0215c59af3...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/AtVSWHZKEYJPd4yZxHm6t1WSDiximS88yyGQVkN2pump/info | 2026-12-18T12:56:46.649Z | `1a81567b8d1c2e65...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/AtVSWHZKEYJPd4yZxHm6t1WSDiximS88yyGQVkN2pump/top_holders | 2026-12-18T12:56:46.796Z | `7337a1d98c319bd7...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/AtVSWHZKEYJPd4yZxHm6t1WSDiximS88yyGQVkN2pump/pools?page=1 | 2026-12-18T12:56:46.996Z | `b5057c22fb3ae14d...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/9A5Uk6wwzNtHYqjzSFwiSgjemGQAKj3A3dK5e4g497fv/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-18T12:56:48.199Z | `4c5471979d0d0961...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-18T12:56:48.275Z | `eedc104764eb6fcc...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `d8302868353e3cae7e853b11537e27c25bc8ff43f0513e7d7c94f901f6498df3`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
