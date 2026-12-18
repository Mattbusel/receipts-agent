# Due-diligence memo: Sakura (SAKURA)

Mint `EWiVNxCqNatzV2paBHyfKUwGLnk7WKs9uZTA5jkTpump` on Solana. Generated 2026-12-18T05:32:20.798Z by Receipts 0.1.0.

**Verdict: CAUTION** (policy `receipts-policy/1`; this is a data screen, not investment advice).

Sakura (SAKURA) trades at $0.0006523 [E01] with $55.7K [E01] of DEX liquidity and $1.81M [E01] of 24h volume. FDV is $652.1K [E01], so liquidity covers 8.55% [E01] of it. The top 10 of 3,075 [E02] holders own 37.49% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06]. Over the last 31 daily closes the price moved 728.07% [E05] with a max drawdown of 45.46% [E05].

## Findings

- **MEDIUM** 24h volume is more than 10x the pool liquidity: heavy churn, bots or wash trading are likely. (24h volume / liquidity: 32.44x [E01]; 24h DEX volume: $1.81M [E01]; DEX liquidity, all pools: $55.7K [E01])
- **MEDIUM** DEX liquidity is below $250,000. (DEX liquidity, all pools: $55.7K [E01])

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | Sakura (SAKURA) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.0006523 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $652.1K | [E01] | data.attributes.fdv_usd |
| Market cap | $586.9K | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $55.7K | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $1.81M | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 999,797,173.46 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | sakura-2 | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 32.44x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 8.55% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 62.4/100 | [E02] | data.attributes.gt_score |
| Holder count | 3,075 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 37.49% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | 0.00% | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | no | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | no | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 10.00% | [E03] | holders[0].percentage |
| Largest holder address | vMyospyPx1VcCSguPEpnExUBeyPaakqmkXCKyjv31WG | [E03] | holders[0].address |
| Pools on first page | 20 | [E04] | len(data) |
| Deepest pool | SAKURA / SOL on pumpswap (9WTHZuyJwCXwxKaunPaowBwv3iFdBGeEuBS9GykLPHmp) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $75.1K | [E04] | max reserve_in_usd |
| Oldest listed pool age | 301.3 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Price spread across pools >= $10K liquidity | 3.68% | [E04] | (max - min) / min of the token's USD price (base or quote side) over pools with reserve >= $10K |
| Daily candles available (deepest pool) | 31 | [E05] | len(ohlcv_list) |
| Price change over 31 daily closes | 728.07% | [E05] | last close / first close - 1 |
| Max drawdown in window | 45.46% | [E05] | max over t of 1 - close_t / running peak |
| Daily volatility (stdev of log returns) | 30.86% | [E05] | sample stdev of ln(close_t / close_t-1) |
| Token program (Solana) | spl-token-2022 | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 999,797,144.66 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | metadataPointer, tokenMetadata | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | agree | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | agree | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.00% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/EWiVNxCqNatzV2paBHyfKUwGLnk7WKs9uZTA5jkTpump | 2026-12-18T05:32:00.977Z | `4f58c6602aefb7bc...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/EWiVNxCqNatzV2paBHyfKUwGLnk7WKs9uZTA5jkTpump/info | 2026-12-18T05:32:01.126Z | `a04cad27eb586884...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/EWiVNxCqNatzV2paBHyfKUwGLnk7WKs9uZTA5jkTpump/top_holders | 2026-12-18T05:32:01.243Z | `a9cddcc22a2dd7a8...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/EWiVNxCqNatzV2paBHyfKUwGLnk7WKs9uZTA5jkTpump/pools?page=1 | 2026-12-18T05:32:01.426Z | `251b7c74fc8c4f2c...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/9WTHZuyJwCXwxKaunPaowBwv3iFdBGeEuBS9GykLPHmp/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-18T05:32:01.552Z | `d1a411145312a55f...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-18T05:32:01.659Z | `5fb9ab4fbd677467...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `e6d1f0c7594eeef691112c6fbd50a3e78dec8e8bbb92cbc3ed28f7de11a1326c`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
