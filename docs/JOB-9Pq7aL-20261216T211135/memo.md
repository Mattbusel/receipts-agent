# Due-diligence memo: DogWifJob (JOB)

Mint `9Pq7aLAbhDG2tTnS22cm6kuysZVcZpLFE368HWuypump` on Solana. Generated 2026-12-16T21:11:35.404Z by Receipts 0.1.0.

**Verdict: CAUTION** (policy `receipts-policy/1`; this is a data screen, not investment advice).

DogWifJob (JOB) trades at $0.003583 [E01] with $110.2K [E01] of DEX liquidity and $1.55M [E01] of 24h volume. FDV is $3.49M [E01], so liquidity covers 3.16% [E01] of it. The top 10 of 2,999 [E02] holders own 11.17% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06]. Over the last 31 daily closes the price moved 70.73% [E05] with a max drawdown of 76.85% [E05].

## Findings

- **MEDIUM** 24h volume is more than 10x the pool liquidity: heavy churn, bots or wash trading are likely. (24h volume / liquidity: 14.06x [E01]; 24h DEX volume: $1.55M [E01]; DEX liquidity, all pools: $110.2K [E01])
- **MEDIUM** DEX liquidity is below $250,000. (DEX liquidity, all pools: $110.2K [E01])
- **MEDIUM** Pools disagree on price by more than 5%. (Price spread across pools >= $10K liquidity: 67.51% [E04])
- **MEDIUM** Price fell more than 50% from its peak inside the window. (Max drawdown in window: 76.85% [E05]; Price change over 31 daily closes: 70.73% [E05])

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | DogWifJob (JOB) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.003583 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $3.49M | [E01] | data.attributes.fdv_usd |
| Market cap | $3.49M | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $110.2K | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $1.55M | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 974,087,140.61 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | dogwifjob | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 14.06x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 3.16% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 85.5/100 | [E02] | data.attributes.gt_score |
| Holder count | 2,999 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 11.17% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | 1.04% | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | no | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | no | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 4.14% | [E03] | holders[0].percentage |
| Largest holder address | HAUVBmNthCFmG9SRXMvZ1GAXNpU955hkPdSAsC2cx4C8 | [E03] | holders[0].address |
| Pools on first page | 20 | [E04] | len(data) |
| Deepest pool | JOB / SOL on pumpswap (HAUVBmNthCFmG9SRXMvZ1GAXNpU955hkPdSAsC2cx4C8) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $221.1K | [E04] | max reserve_in_usd |
| Oldest listed pool age | 50.1 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Price spread across pools >= $10K liquidity | 67.51% | [E04] | (max - min) / min of the token's USD price (base or quote side) over pools with reserve >= $10K |
| Daily candles available (deepest pool) | 31 | [E05] | len(ohlcv_list) |
| Price change over 31 daily closes | 70.73% | [E05] | last close / first close - 1 |
| Max drawdown in window | 76.85% | [E05] | max over t of 1 - close_t / running peak |
| Daily volatility (stdev of log returns) | 28.04% | [E05] | sample stdev of ln(close_t / close_t-1) |
| Token program (Solana) | spl-token-2022 | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 974,087,140.61 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | metadataPointer, tokenMetadata | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | agree | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | agree | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.00% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/9Pq7aLAbhDG2tTnS22cm6kuysZVcZpLFE368HWuypump | 2026-12-16T21:11:16.394Z | `62de160d541f0366...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/9Pq7aLAbhDG2tTnS22cm6kuysZVcZpLFE368HWuypump/info | 2026-12-16T21:11:16.580Z | `ac064f0ee3747dbe...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/9Pq7aLAbhDG2tTnS22cm6kuysZVcZpLFE368HWuypump/top_holders | 2026-12-16T21:11:16.713Z | `f405d11fe7f7c208...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/9Pq7aLAbhDG2tTnS22cm6kuysZVcZpLFE368HWuypump/pools?page=1 | 2026-12-16T21:11:16.875Z | `4ab50e126def4a77...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/HAUVBmNthCFmG9SRXMvZ1GAXNpU955hkPdSAsC2cx4C8/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-16T21:11:17.027Z | `187373d9f1964ba0...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-16T21:11:17.092Z | `23cca8ac9842f9cc...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `c45bc85dc3aa012f1d4224b3d65cdddf2fbbcb424ea15306dd069f71ef5a3bc8`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
