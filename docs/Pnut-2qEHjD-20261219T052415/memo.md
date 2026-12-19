# Due-diligence memo: Peanut the Squirrel (Pnut)

Mint `2qEHjDLDLbuBgRYvsxhc5D6uDWAivNFZGan56P1tpump` on Solana. Generated 2026-12-19T05:24:15.156Z by Receipts 0.1.0.

**Verdict: CAUTION** (policy `receipts-policy/1`; this is a data screen, not investment advice).

Peanut the Squirrel (Pnut) trades at $0.003820 [E01] with $1.25M [E01] of DEX liquidity and $1.49M [E01] of 24h volume. FDV is $3.82M [E01], so liquidity covers 32.64% [E01] of it. The top 10 of 79,614 [E02] holders own 73.54% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06]. Over the last 31 daily closes the price moved -86.66% [E05] with a max drawdown of 89.90% [E05].

## Findings

- **MEDIUM** Price fell more than 50% from its peak inside the window. (Max drawdown in window: 89.90% [E05]; Price change over 31 daily closes: -86.66% [E05])
- **MEDIUM** Top 10 holders own more than 50% of supply (may include locks, vesting or exchange wallets: check the addresses). (Top 10 holders' share: 73.54% [E02]; Largest holder address: 2a2XS6GaGwu8orHaaR8mT2rYi8PJBcfQWf7yDkW4UmsR [E03])

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | Peanut the Squirrel (Pnut) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.003820 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $3.82M | [E01] | data.attributes.fdv_usd |
| Market cap | $3.82M | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $1.25M | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $1.49M | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 999,837,670.92 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | not listed | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 1.19x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 32.64% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 85.5/100 | [E02] | data.attributes.gt_score |
| Holder count | 79,614 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 73.54% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | 0.00% | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | no | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | no | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 13.61% | [E03] | holders[0].percentage |
| Largest holder address | 2a2XS6GaGwu8orHaaR8mT2rYi8PJBcfQWf7yDkW4UmsR | [E03] | holders[0].address |
| Pools on first page | 20 | [E04] | len(data) |
| Deepest pool | Pnut / SOL on raydium (4AZRPNEfCJ7iw28rJu5aUyeQhYcvdcNm8cswyL51AY9i) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $721.2K | [E04] | max reserve_in_usd |
| Oldest listed pool age | 778.6 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Daily candles available (deepest pool) | 31 | [E05] | len(ohlcv_list) |
| Price change over 31 daily closes | -86.66% | [E05] | last close / first close - 1 |
| Max drawdown in window | 89.90% | [E05] | max over t of 1 - close_t / running peak |
| Daily volatility (stdev of log returns) | 20.39% | [E05] | sample stdev of ln(close_t / close_t-1) |
| Token program (Solana) | spl-token | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 999,837,670.92 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | none | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | agree | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | agree | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.00% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/2qEHjDLDLbuBgRYvsxhc5D6uDWAivNFZGan56P1tpump | 2026-12-19T05:23:55.441Z | `e12309222688dae7...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/2qEHjDLDLbuBgRYvsxhc5D6uDWAivNFZGan56P1tpump/info | 2026-12-19T05:23:55.649Z | `393857de58c86514...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/2qEHjDLDLbuBgRYvsxhc5D6uDWAivNFZGan56P1tpump/top_holders | 2026-12-19T05:23:55.749Z | `10381fc0f85ed3d0...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/2qEHjDLDLbuBgRYvsxhc5D6uDWAivNFZGan56P1tpump/pools?page=1 | 2026-12-19T05:23:55.940Z | `ab1813409263731a...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/4AZRPNEfCJ7iw28rJu5aUyeQhYcvdcNm8cswyL51AY9i/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-19T05:23:56.364Z | `a601f70b9e3b0ff4...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-19T05:23:56.548Z | `c75c099bec537f94...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `d7c51dae77f2e125a72702082708c3c7ec4b622158e052ab207f237b01d83a4a`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
