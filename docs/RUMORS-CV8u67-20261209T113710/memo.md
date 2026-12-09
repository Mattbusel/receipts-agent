# Due-diligence memo: Hearing Rumors (RUMORS)

Mint `CV8u678L71xAv21rGRjnaxvXkHsXvsb99w8z1NCNpump` on Solana. Generated 2026-12-09T11:37:10.006Z by Receipts 0.1.0.

**Verdict: HIGH RISK** (policy `receipts-policy/1`; this is a data screen, not investment advice).

Hearing Rumors (RUMORS) trades at $0.00004338 [E01] with $12.0K [E01] of DEX liquidity and $3.54M [E01] of 24h volume. FDV is $42.1K [E01], so liquidity covers 28.51% [E01] of it. The top 10 of 2,314 [E02] holders own 32.35% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06]. Over the last 2 daily closes the price moved -81.63% [E05] with a max drawdown of 81.63% [E05].

## Findings

- **HIGH** DEX liquidity is below $50,000. (DEX liquidity, all pools: $12.0K [E01])
- **MEDIUM** 24h volume is more than 10x the pool liquidity: heavy churn, bots or wash trading are likely. (24h volume / liquidity: 294.94x [E01]; 24h DEX volume: $3.54M [E01]; DEX liquidity, all pools: $12.0K [E01])
- **MEDIUM** Oldest pool is younger than 3 days: no trading history to judge. (Oldest listed pool age: 0.6 days [E04])
- **MEDIUM** Price fell more than 50% from its peak inside the window. (Max drawdown in window: 81.63% [E05]; Price change over 2 daily closes: -81.63% [E05])

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | Hearing Rumors (RUMORS) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.00004338 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $42.1K | [E01] | data.attributes.fdv_usd |
| Market cap | n/a | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $12.0K | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $3.54M | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 971,035,637.47 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | not listed | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 294.94x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 28.51% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 71.9/100 | [E02] | data.attributes.gt_score |
| Holder count | 2,314 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 32.35% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | 0.00% | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | no | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | no | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 17.45% | [E03] | holders[0].percentage |
| Largest holder address | FktzPPXejbQLNhbBQdqJyJbhmwMmcykzzMuLBpk5X7Gb | [E03] | holders[0].address |
| Pools on first page | 20 | [E04] | len(data) |
| Deepest pool | RUMORS / SOL on pumpswap (FktzPPXejbQLNhbBQdqJyJbhmwMmcykzzMuLBpk5X7Gb) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $15.6K | [E04] | max reserve_in_usd |
| Oldest listed pool age | 0.6 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Daily candles available (deepest pool) | 2 | [E05] | len(ohlcv_list) |
| Price change over 2 daily closes | -81.63% | [E05] | last close / first close - 1 |
| Max drawdown in window | 81.63% | [E05] | max over t of 1 - close_t / running peak |
| Daily volatility (stdev of log returns) | 0.00% | [E05] | sample stdev of ln(close_t / close_t-1) |
| Token program (Solana) | spl-token-2022 | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 971,029,339.33 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | metadataPointer, tokenMetadata | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | agree | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | agree | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.00% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/CV8u678L71xAv21rGRjnaxvXkHsXvsb99w8z1NCNpump | 2026-12-09T11:36:51.080Z | `c993f31eda8e191e...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/CV8u678L71xAv21rGRjnaxvXkHsXvsb99w8z1NCNpump/info | 2026-12-09T11:36:51.224Z | `547483247eabc6cd...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/CV8u678L71xAv21rGRjnaxvXkHsXvsb99w8z1NCNpump/top_holders | 2026-12-09T11:36:51.335Z | `fdaf3118af6a1115...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/CV8u678L71xAv21rGRjnaxvXkHsXvsb99w8z1NCNpump/pools?page=1 | 2026-12-09T11:36:51.554Z | `5b8ef113fb759065...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/FktzPPXejbQLNhbBQdqJyJbhmwMmcykzzMuLBpk5X7Gb/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-09T11:36:51.710Z | `2e1fbb79d9a42821...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-09T11:36:51.769Z | `3374f65a44aa2979...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `0e56b982c07b9ee39fabaf3c999d98aacb14e9f325bfc8ca54f850ac67f5ed78`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
