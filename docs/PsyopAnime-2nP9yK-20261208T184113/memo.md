# Due-diligence memo: PsyopAnime (PsyopAnime)

Mint `2nP9yKQNSGQy851iyawDvBkzkK2R2aqKArQCKc2gpump` on Solana. Generated 2026-12-08T18:41:13.042Z by Receipts 0.1.0.

**Verdict: CAUTION** (policy `receipts-policy/1`; this is a data screen, not investment advice).

PsyopAnime (PsyopAnime) trades at $0.0005196 [E01] with $87.1K [E01] of DEX liquidity and $722.2K [E01] of 24h volume. FDV is $519.6K [E01], so liquidity covers 16.76% [E01] of it. The top 10 of 10,801 [E02] holders own 31.61% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06]. Over the last 31 daily closes the price moved -4.26% [E05] with a max drawdown of 55.91% [E05].

## Findings

- **MEDIUM** DEX liquidity is below $250,000. (DEX liquidity, all pools: $87.1K [E01])
- **MEDIUM** Price fell more than 50% from its peak inside the window. (Max drawdown in window: 55.91% [E05]; Price change over 31 daily closes: -4.26% [E05])

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | PsyopAnime (PsyopAnime) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.0005196 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $519.6K | [E01] | data.attributes.fdv_usd |
| Market cap | $519.6K | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $87.1K | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $722.2K | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 999,906,241.64 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | psyopanime | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 8.30x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 16.76% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 78.6/100 | [E02] | data.attributes.gt_score |
| Holder count | 10,801 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 31.61% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | 0.00% | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | no | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | no | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 11.53% | [E03] | holders[0].percentage |
| Largest holder address | FpyosQzp5ijfrxqqBVNm67rfam7VsbVNAm7PUf8Yvt1c | [E03] | holders[0].address |
| Pools on first page | 20 | [E04] | len(data) |
| Deepest pool | PsyopAnime / SOL on pumpswap (FpyosQzp5ijfrxqqBVNm67rfam7VsbVNAm7PUf8Yvt1c) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $119.3K | [E04] | max reserve_in_usd |
| Oldest listed pool age | 332.7 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Price spread across pools >= $10K liquidity | 0.23% | [E04] | (max - min) / min of the token's USD price (base or quote side) over pools with reserve >= $10K |
| Daily candles available (deepest pool) | 31 | [E05] | len(ohlcv_list) |
| Price change over 31 daily closes | -4.26% | [E05] | last close / first close - 1 |
| Max drawdown in window | 55.91% | [E05] | max over t of 1 - close_t / running peak |
| Daily volatility (stdev of log returns) | 10.93% | [E05] | sample stdev of ln(close_t / close_t-1) |
| Token program (Solana) | spl-token-2022 | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 999,906,241.64 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | metadataPointer, tokenMetadata | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | agree | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | agree | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.00% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/2nP9yKQNSGQy851iyawDvBkzkK2R2aqKArQCKc2gpump | 2026-12-08T18:40:54.273Z | `34511f856049dc9a...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/2nP9yKQNSGQy851iyawDvBkzkK2R2aqKArQCKc2gpump/info | 2026-12-08T18:40:54.427Z | `d60b18f28813eb83...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/2nP9yKQNSGQy851iyawDvBkzkK2R2aqKArQCKc2gpump/top_holders | 2026-12-08T18:40:54.549Z | `1cf8efb8aa7eda61...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/2nP9yKQNSGQy851iyawDvBkzkK2R2aqKArQCKc2gpump/pools?page=1 | 2026-12-08T18:40:54.731Z | `bf3d8f371bb21b35...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/FpyosQzp5ijfrxqqBVNm67rfam7VsbVNAm7PUf8Yvt1c/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-08T18:40:54.878Z | `90a40d256aa08f86...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-08T18:40:54.910Z | `c8f71636a487474e...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `8363fdbbb2a74454024b1f2cd605d31cd4c435d6cb30af7dda15ebf0a83f3c1c`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
