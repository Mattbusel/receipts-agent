# Due-diligence memo: lastcountry (LAST)

Mint `5o84YapLYeiFujURZe6ACbhp4KtiCSNUPNdK1sNKpump` on Solana. Generated 2026-12-16T08:41:07.712Z by Receipts 0.1.0.

**Verdict: HIGH RISK** (policy `receipts-policy/1`; this is a data screen, not investment advice).

lastcountry (LAST) trades at $0.0002766 [E01] with $18.8K [E01] of DEX liquidity and $1.18M [E01] of 24h volume. FDV is $266.9K [E01], so liquidity covers 7.05% [E01] of it. The top 10 of 1,614 [E02] holders own 22.01% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06]. Over the last 3 daily closes the price moved 447.79% [E05] with a max drawdown of 42.09% [E05].

## Findings

- **HIGH** DEX liquidity is below $50,000. (DEX liquidity, all pools: $18.8K [E01])
- **MEDIUM** 24h volume is more than 10x the pool liquidity: heavy churn, bots or wash trading are likely. (24h volume / liquidity: 62.55x [E01]; 24h DEX volume: $1.18M [E01]; DEX liquidity, all pools: $18.8K [E01])
- **MEDIUM** Oldest pool is younger than 3 days: no trading history to judge. (Oldest listed pool age: 1.5 days [E04])
- **MEDIUM** Pools disagree on price by more than 5%. (Price spread across pools >= $10K liquidity: 38.94% [E04])

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | lastcountry (LAST) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.0002766 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $266.9K | [E01] | data.attributes.fdv_usd |
| Market cap | $266.9K | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $18.8K | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $1.18M | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 964,943,510.24 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | lastcountry | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 62.55x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 7.05% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 74.5/100 | [E02] | data.attributes.gt_score |
| Holder count | 1,614 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 22.01% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | 0.00% | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | no | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | no | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 6.26% | [E03] | holders[0].percentage |
| Largest holder address | 4KqQxXeWxQvjEcxRZ9ma56pnjYmEaWsviXzh6Jv3DuVV | [E03] | holders[0].address |
| Pools on first page | 7 | [E04] | len(data) |
| Deepest pool | LAST / SOL on pumpswap (4KqQxXeWxQvjEcxRZ9ma56pnjYmEaWsviXzh6Jv3DuVV) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $34.8K | [E04] | max reserve_in_usd |
| Oldest listed pool age | 1.5 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Price spread across pools >= $10K liquidity | 38.94% | [E04] | (max - min) / min of the token's USD price (base or quote side) over pools with reserve >= $10K |
| Daily candles available (deepest pool) | 3 | [E05] | len(ohlcv_list) |
| Price change over 3 daily closes | 447.79% | [E05] | last close / first close - 1 |
| Max drawdown in window | 42.09% | [E05] | max over t of 1 - close_t / running peak |
| Daily volatility (stdev of log returns) | 197.52% | [E05] | sample stdev of ln(close_t / close_t-1) |
| Token program (Solana) | spl-token-2022 | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 964,943,510.24 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | metadataPointer, tokenMetadata | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | agree | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | agree | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.00% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/5o84YapLYeiFujURZe6ACbhp4KtiCSNUPNdK1sNKpump | 2026-12-16T08:40:48.293Z | `0f825f191d3cbc9f...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/5o84YapLYeiFujURZe6ACbhp4KtiCSNUPNdK1sNKpump/info | 2026-12-16T08:40:48.413Z | `7164a2cbd00f1497...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/5o84YapLYeiFujURZe6ACbhp4KtiCSNUPNdK1sNKpump/top_holders | 2026-12-16T08:40:48.531Z | `737cade07dbf6272...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/5o84YapLYeiFujURZe6ACbhp4KtiCSNUPNdK1sNKpump/pools?page=1 | 2026-12-16T08:40:48.709Z | `bb9f2fc36bf47b60...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/4KqQxXeWxQvjEcxRZ9ma56pnjYmEaWsviXzh6Jv3DuVV/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-16T08:40:48.840Z | `5d188c7f34707cb2...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-16T08:40:48.967Z | `67128398cdb62ec9...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `0d99cec8cd3072ba20f6d850f870c57ac1b150cc09fdc4d0df869926ced4d5d1`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
