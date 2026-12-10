# Due-diligence memo: Tung Tung Tung Sahur (TripleT)

Mint `J8PSdNP3QewKq2Z1JJJFDMaqF7KcaiJhR7gbr5KZpump` on Solana. Generated 2026-12-10T22:58:37.592Z by Receipts 0.1.0.

**Verdict: CAUTION** (policy `receipts-policy/1`; this is a data screen, not investment advice).

Tung Tung Tung Sahur (TripleT) trades at $0.001997 [E01] with $164.7K [E01] of DEX liquidity and $544.3K [E01] of 24h volume. FDV is $2.00M [E01], so liquidity covers 8.25% [E01] of it. The top 10 of 25,265 [E02] holders own 25.43% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06]. Over the last 31 daily closes the price moved -25.13% [E05] with a max drawdown of 53.27% [E05].

## Findings

- **MEDIUM** DEX liquidity is below $250,000. (DEX liquidity, all pools: $164.7K [E01])
- **MEDIUM** Price fell more than 50% from its peak inside the window. (Max drawdown in window: 53.27% [E05]; Price change over 31 daily closes: -25.13% [E05])

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | Tung Tung Tung Sahur (TripleT) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.001997 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $2.00M | [E01] | data.attributes.fdv_usd |
| Market cap | $2.00M | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $164.7K | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $544.3K | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 999,864,617.83 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | tung-tung-tung-sahur-2 | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 3.31x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 8.25% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 82.3/100 | [E02] | data.attributes.gt_score |
| Holder count | 25,265 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 25.43% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | 0.00% | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | no | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | no | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 6.45% | [E03] | holders[0].percentage |
| Largest holder address | 3KFCgJ5R3zshW8hTDbzjSrrKSRYmKvsMfhc4Vo4iddxD | [E03] | holders[0].address |
| Pools on first page | 20 | [E04] | len(data) |
| Deepest pool | TripleT / SOL on pumpswap (3KFCgJ5R3zshW8hTDbzjSrrKSRYmKvsMfhc4Vo4iddxD) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $253.4K | [E04] | max reserve_in_usd |
| Oldest listed pool age | 289.6 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Price spread across pools >= $10K liquidity | 1.38% | [E04] | (max - min) / min of the token's USD price (base or quote side) over pools with reserve >= $10K |
| Daily candles available (deepest pool) | 31 | [E05] | len(ohlcv_list) |
| Price change over 31 daily closes | -25.13% | [E05] | last close / first close - 1 |
| Max drawdown in window | 53.27% | [E05] | max over t of 1 - close_t / running peak |
| Daily volatility (stdev of log returns) | 15.72% | [E05] | sample stdev of ln(close_t / close_t-1) |
| Token program (Solana) | spl-token-2022 | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 999,864,617.83 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | metadataPointer, tokenMetadata | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | agree | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | agree | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.00% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/J8PSdNP3QewKq2Z1JJJFDMaqF7KcaiJhR7gbr5KZpump | 2026-12-10T22:58:18.303Z | `a0219c325a4510b1...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/J8PSdNP3QewKq2Z1JJJFDMaqF7KcaiJhR7gbr5KZpump/info | 2026-12-10T22:58:18.430Z | `bdc6b3e804691af2...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/J8PSdNP3QewKq2Z1JJJFDMaqF7KcaiJhR7gbr5KZpump/top_holders | 2026-12-10T22:58:18.558Z | `d4a3b996af134d80...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/J8PSdNP3QewKq2Z1JJJFDMaqF7KcaiJhR7gbr5KZpump/pools?page=1 | 2026-12-10T22:58:18.763Z | `8f4fda201ba274c3...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/3KFCgJ5R3zshW8hTDbzjSrrKSRYmKvsMfhc4Vo4iddxD/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-10T22:58:18.910Z | `615d4b171c8c2bb3...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-10T22:58:19.039Z | `c8a48f57fa681004...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `91e94d584978f3ea1cf1bae279d69f8b79e0081b3881bb2df35776841ac3b985`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
