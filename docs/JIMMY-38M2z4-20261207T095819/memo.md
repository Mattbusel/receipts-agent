# Due-diligence memo: Jimmy Rustles (JIMMY)

Mint `38M2z4UCfZEkUHFzD48vhKQhFhNyRGto8pZbLjNipump` on Solana. Generated 2026-12-07T09:58:19.593Z by Receipts 0.1.0.

**Verdict: HIGH RISK** (policy `receipts-policy/1`; this is a data screen, not investment advice).

Jimmy Rustles (JIMMY) trades at $0.0001407 [E01] with $25.1K [E01] of DEX liquidity and $99.9K [E01] of 24h volume. FDV is $131.4K [E01], so liquidity covers 19.07% [E01] of it. The top 10 of 4,105 [E02] holders own 37.53% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06]. Over the last 15 daily closes the price moved -48.84% [E05] with a max drawdown of 90.94% [E05].

## Findings

- **HIGH** DEX liquidity is below $50,000. (DEX liquidity, all pools: $25.1K [E01])
- **MEDIUM** Pools disagree on price by more than 5%. (Price spread across pools >= $10K liquidity: 1210.17% [E04])
- **MEDIUM** Price fell more than 50% from its peak inside the window. (Max drawdown in window: 90.94% [E05]; Price change over 15 daily closes: -48.84% [E05])

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | Jimmy Rustles (JIMMY) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.0001407 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $131.4K | [E01] | data.attributes.fdv_usd |
| Market cap | $131.4K | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $25.1K | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $99.9K | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 933,780,405.99 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | jimmy-rustles | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 3.99x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 19.07% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 63.8/100 | [E02] | data.attributes.gt_score |
| Holder count | 4,105 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 37.53% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | 0.00% | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | no | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | no | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 14.08% | [E03] | holders[0].percentage |
| Largest holder address | FnHWfV49ywCtGCDTyf34AVN8BiXxcgXUKqLctkrkP1gQ | [E03] | holders[0].address |
| Pools on first page | 20 | [E04] | len(data) |
| Deepest pool | JIMMY / SOL on pumpswap (FnHWfV49ywCtGCDTyf34AVN8BiXxcgXUKqLctkrkP1gQ) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $35.0K | [E04] | max reserve_in_usd |
| Oldest listed pool age | 13.5 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Price spread across pools >= $10K liquidity | 1210.17% | [E04] | (max - min) / min of the token's USD price (base or quote side) over pools with reserve >= $10K |
| Daily candles available (deepest pool) | 15 | [E05] | len(ohlcv_list) |
| Price change over 15 daily closes | -48.84% | [E05] | last close / first close - 1 |
| Max drawdown in window | 90.94% | [E05] | max over t of 1 - close_t / running peak |
| Daily volatility (stdev of log returns) | 55.61% | [E05] | sample stdev of ln(close_t / close_t-1) |
| Token program (Solana) | spl-token-2022 | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 933,780,405.99 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | metadataPointer, tokenMetadata | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | agree | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | agree | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.00% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/38M2z4UCfZEkUHFzD48vhKQhFhNyRGto8pZbLjNipump | 2026-12-07T09:58:00.320Z | `91f980d8fb7463e1...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/38M2z4UCfZEkUHFzD48vhKQhFhNyRGto8pZbLjNipump/info | 2026-12-07T09:58:00.437Z | `70a2c8e10021d3ce...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/38M2z4UCfZEkUHFzD48vhKQhFhNyRGto8pZbLjNipump/top_holders | 2026-12-07T09:58:00.550Z | `45d1c5165cc0d3ed...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/38M2z4UCfZEkUHFzD48vhKQhFhNyRGto8pZbLjNipump/pools?page=1 | 2026-12-07T09:58:00.711Z | `39f7f24da9eb861d...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/FnHWfV49ywCtGCDTyf34AVN8BiXxcgXUKqLctkrkP1gQ/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-07T09:58:00.852Z | `23862741e7cd9a15...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-07T09:58:01.009Z | `a6e22176cf6c7dff...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `f09aaa10edce28f836adfca97e0c06469229434a6cb1f30920853a0555db12ce`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
