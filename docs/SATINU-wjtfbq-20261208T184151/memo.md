# Due-diligence memo: Satoshi Inu (SATINU)

Mint `wjtfbqJa2fGybxjmL7gqft2fW8S7mBRnx6aXDNTpump` on Solana. Generated 2026-12-08T18:41:51.876Z by Receipts 0.1.0.

**Verdict: HIGH RISK** (policy `receipts-policy/1`; this is a data screen, not investment advice).

Satoshi Inu (SATINU) trades at $0.0002931 [E01] with $19.9K [E01] of DEX liquidity and $1.69M [E01] of 24h volume. FDV is $292.2K [E01], so liquidity covers 6.82% [E01] of it. The top 10 of 11,944 [E02] holders own 18.33% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06]. Over the last 2 daily closes the price moved -92.86% [E05] with a max drawdown of 92.86% [E05].

## Findings

- **HIGH** DEX liquidity is below $50,000. (DEX liquidity, all pools: $19.9K [E01])
- **MEDIUM** 24h volume is more than 10x the pool liquidity: heavy churn, bots or wash trading are likely. (24h volume / liquidity: 84.67x [E01]; 24h DEX volume: $1.69M [E01]; DEX liquidity, all pools: $19.9K [E01])
- **MEDIUM** Oldest pool is younger than 3 days: no trading history to judge. (Oldest listed pool age: 1.6 days [E04])
- **MEDIUM** Price fell more than 50% from its peak inside the window. (Max drawdown in window: 92.86% [E05]; Price change over 2 daily closes: -92.86% [E05])

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | Satoshi Inu (SATINU) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.0002931 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $292.2K | [E01] | data.attributes.fdv_usd |
| Market cap | n/a | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $19.9K | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $1.69M | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 997,007,658.17 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | not listed | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 84.67x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 6.82% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 33.9/100 | [E02] | data.attributes.gt_score |
| Holder count | 11,944 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 18.33% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | 0.00% | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | no | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | no | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 6.91% | [E03] | holders[0].percentage |
| Largest holder address | EqPDoXhYAgtupSPYUXnGxWyiGNKH1ZiFCVqCDJvQjH9k | [E03] | holders[0].address |
| Pools on first page | 5 | [E04] | len(data) |
| Deepest pool | SATINU / SOL on pumpswap (EqPDoXhYAgtupSPYUXnGxWyiGNKH1ZiFCVqCDJvQjH9k) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $38.9K | [E04] | max reserve_in_usd |
| Oldest listed pool age | 1.6 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Daily candles available (deepest pool) | 2 | [E05] | len(ohlcv_list) |
| Price change over 2 daily closes | -92.86% | [E05] | last close / first close - 1 |
| Max drawdown in window | 92.86% | [E05] | max over t of 1 - close_t / running peak |
| Daily volatility (stdev of log returns) | 0.00% | [E05] | sample stdev of ln(close_t / close_t-1) |
| Token program (Solana) | spl-token-2022 | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 997,007,656.59 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | metadataPointer, tokenMetadata | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | agree | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | agree | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.00% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/wjtfbqJa2fGybxjmL7gqft2fW8S7mBRnx6aXDNTpump | 2026-12-08T18:41:33.081Z | `40f843003e962539...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/wjtfbqJa2fGybxjmL7gqft2fW8S7mBRnx6aXDNTpump/info | 2026-12-08T18:41:33.226Z | `9875d270ceb12e37...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/wjtfbqJa2fGybxjmL7gqft2fW8S7mBRnx6aXDNTpump/top_holders | 2026-12-08T18:41:33.333Z | `a82fe90052fbba78...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/wjtfbqJa2fGybxjmL7gqft2fW8S7mBRnx6aXDNTpump/pools?page=1 | 2026-12-08T18:41:33.498Z | `de542c5d287cb8bf...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/EqPDoXhYAgtupSPYUXnGxWyiGNKH1ZiFCVqCDJvQjH9k/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-08T18:41:33.676Z | `8ed488f8ecacd17e...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-08T18:41:33.709Z | `7ed5648ad66c3b5e...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `80d94e4059e517673dff47a2824937f2d1fcb72ff2973ec1bfa0a659e7668d09`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
