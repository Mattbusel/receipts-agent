# Due-diligence memo: USELESS COIN (USELESS)

Mint `Dz9mQ9NzkBcCsuGPFJ3r1bS4wgqKMHBPiVuniW8Mbonk` on Solana. Generated 2026-12-19T12:25:19.727Z by Receipts 0.1.0.

**Verdict: NO RED FLAGS FOUND** (policy `receipts-policy/1`; this is a data screen, not investment advice).

USELESS COIN (USELESS) trades at $0.09978 [E01] with $2.36M [E01] of DEX liquidity and $1.44M [E01] of 24h volume. FDV is $99.69M [E01], so liquidity covers 2.37% [E01] of it. The top 10 of 71,987 [E02] holders own 39.28% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06]. Over the last 31 daily closes the price moved 0.58% [E05] with a max drawdown of 31.02% [E05].

## Findings

No policy rule fired.

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | USELESS COIN (USELESS) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.09978 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $99.69M | [E01] | data.attributes.fdv_usd |
| Market cap | $99.77M | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $2.36M | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $1.44M | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 999,076,667.51 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | useless-3 | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 0.61x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 2.37% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 64.0/100 | [E02] | data.attributes.gt_score |
| Holder count | 71,987 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 39.28% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | 0.00% | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | no | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | no | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 8.49% | [E03] | holders[0].percentage |
| Largest holder address | GSAEQH3xBxuwUAboU938yoRZbRkpxsvZjBw3aLT2bnDR | [E03] | holders[0].address |
| Pools on first page | 20 | [E04] | len(data) |
| Deepest pool | USELESS / SOL on raydium (Q2sPHPdUWFMg7M7wwrQKLrn619cAucfRsmhVJffodSp) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $2.56M | [E04] | max reserve_in_usd |
| Oldest listed pool age | 586.8 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Price spread across pools >= $10K liquidity | 1.53% | [E04] | (max - min) / min of the token's USD price (base or quote side) over pools with reserve >= $10K |
| Daily candles available (deepest pool) | 31 | [E05] | len(ohlcv_list) |
| Price change over 31 daily closes | 0.58% | [E05] | last close / first close - 1 |
| Max drawdown in window | 31.02% | [E05] | max over t of 1 - close_t / running peak |
| Daily volatility (stdev of log returns) | 9.25% | [E05] | sample stdev of ln(close_t / close_t-1) |
| Token program (Solana) | spl-token | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 999,076,667.51 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | none | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | agree | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | agree | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.00% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/Dz9mQ9NzkBcCsuGPFJ3r1bS4wgqKMHBPiVuniW8Mbonk | 2026-12-19T12:24:59.652Z | `ab0ec379ff98abf9...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/Dz9mQ9NzkBcCsuGPFJ3r1bS4wgqKMHBPiVuniW8Mbonk/info | 2026-12-19T12:24:59.818Z | `b75dec9151de282d...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/Dz9mQ9NzkBcCsuGPFJ3r1bS4wgqKMHBPiVuniW8Mbonk/top_holders | 2026-12-19T12:24:59.934Z | `164907d44e2dfa63...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/Dz9mQ9NzkBcCsuGPFJ3r1bS4wgqKMHBPiVuniW8Mbonk/pools?page=1 | 2026-12-19T12:25:00.459Z | `2f6cd03e0ba56546...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/Q2sPHPdUWFMg7M7wwrQKLrn619cAucfRsmhVJffodSp/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-19T12:25:00.995Z | `1282482f8473a15d...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-19T12:25:01.129Z | `f5164972ab739114...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `b6475ff5c966c6d1971a901bbea72cb200f71bed015b8f9bdab9db6295308066`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
