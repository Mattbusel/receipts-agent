# Due-diligence memo: Jupiter (JUP)

Mint `JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN` on Solana. Generated 2026-12-07T09:37:49.447Z by Receipts 0.1.0.

**Verdict: CAUTION** (policy `receipts-policy/1`; this is a data screen, not investment advice).

Jupiter (JUP) trades at $0.2139 [E01] with $3.18M [E01] of DEX liquidity and $6.38M [E01] of 24h volume. FDV is $1.47B [E01], so liquidity covers 0.22% [E01] of it. The top 10 of 825,001 [E02] holders own 64.68% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06]. Over the last 31 daily closes the price moved -11.14% [E05] with a max drawdown of 27.38% [E05].

## Findings

- **MEDIUM** On-chain DEX liquidity is under 1% of FDV (centralized-exchange depth is not counted). (Liquidity / FDV: 0.22% [E01]; DEX liquidity, all pools: $3.18M [E01]; Fully diluted valuation: $1.47B [E01])
- **MEDIUM** Top 10 holders own more than 50% of supply (may include locks, vesting or exchange wallets: check the addresses). (Top 10 holders' share: 64.68% [E02]; Largest holder address: EXJHiMkj6NRFDfhWBMKccHNwdSpCT7tdvQeRf87yHm6T [E03])

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | Jupiter (JUP) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.2139 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $1.47B | [E01] | data.attributes.fdv_usd |
| Market cap | $709.92M | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $3.18M | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $6.38M | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 6,861,485,377.97 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | jupiter-exchange-solana | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 2.01x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 0.22% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 89.6/100 | [E02] | data.attributes.gt_score |
| Holder count | 825,001 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 64.68% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | 0.00% | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | no | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | no | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 24.78% | [E03] | holders[0].percentage |
| Largest holder address | EXJHiMkj6NRFDfhWBMKccHNwdSpCT7tdvQeRf87yHm6T | [E03] | holders[0].address |
| Pools on first page | 20 | [E04] | len(data) |
| Deepest pool | JUP / SOL on meteora (C8Gr6AUuq9hEdSYJzoEpNcdjpojPZwqG5MtQbeouNNwg) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $1.46M | [E04] | max reserve_in_usd |
| Oldest listed pool age | 1033.3 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Price spread across pools >= $10K liquidity | 2.85% | [E04] | (max - min) / min of the token's USD price (base or quote side) over pools with reserve >= $10K |
| Daily candles available (deepest pool) | 31 | [E05] | len(ohlcv_list) |
| Price change over 31 daily closes | -11.14% | [E05] | last close / first close - 1 |
| Max drawdown in window | 27.38% | [E05] | max over t of 1 - close_t / running peak |
| Daily volatility (stdev of log returns) | 6.35% | [E05] | sample stdev of ln(close_t / close_t-1) |
| Token program (Solana) | spl-token | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 6,861,485,377.97 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | none | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | agree | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | agree | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.00% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN | 2026-12-07T09:37:30.742Z | `36aa092fa9d859a4...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN/info | 2026-12-07T09:37:30.873Z | `44ec5819a767870e...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN/top_holders | 2026-12-07T09:37:30.978Z | `b6bc3d68b1d2bd7e...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN/pools?page=1 | 2026-12-07T09:37:31.138Z | `3b4543b27a58c98f...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/C8Gr6AUuq9hEdSYJzoEpNcdjpojPZwqG5MtQbeouNNwg/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-07T09:37:31.248Z | `89829e71653165d2...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-07T09:37:31.286Z | `cbe8bd4b603958e6...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `87165618c018535e894ebd4a5be92245f333a2973628cb0bff658ea9d55ee886`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
