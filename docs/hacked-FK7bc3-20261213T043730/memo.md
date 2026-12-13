# Due-diligence memo: hacked (hacked)

Mint `FK7bc3fR8UL8uogN2u8J9yEpEbQJKR7yKsp3G8rvpump` on Solana. Generated 2026-12-13T04:37:30.951Z by Receipts 0.1.0.

**Verdict: HIGH RISK** (policy `receipts-policy/1`; this is a data screen, not investment advice).

hacked (hacked) trades at $0.0001783 [E01] with $17.9K [E01] of DEX liquidity and $531.1K [E01] of 24h volume. FDV is $169.4K [E01], so liquidity covers 10.58% [E01] of it. The top 10 of 1,172 [E02] holders own 34.97% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06]. Over the last 19 daily closes the price moved 748.20% [E05] with a max drawdown of 68.12% [E05].

## Findings

- **HIGH** DEX liquidity is below $50,000. (DEX liquidity, all pools: $17.9K [E01])
- **MEDIUM** 24h volume is more than 10x the pool liquidity: heavy churn, bots or wash trading are likely. (24h volume / liquidity: 29.64x [E01]; 24h DEX volume: $531.1K [E01]; DEX liquidity, all pools: $17.9K [E01])
- **MEDIUM** Pools disagree on price by more than 5%. (Price spread across pools >= $10K liquidity: 139.43% [E04])
- **MEDIUM** Price fell more than 50% from its peak inside the window. (Max drawdown in window: 68.12% [E05]; Price change over 19 daily closes: 748.20% [E05])

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | hacked (hacked) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.0001783 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $169.4K | [E01] | data.attributes.fdv_usd |
| Market cap | $169.4K | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $17.9K | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $531.1K | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 950,028,862.89 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | hacked | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 29.64x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 10.58% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 50.1/100 | [E02] | data.attributes.gt_score |
| Holder count | 1,172 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 34.97% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | 0.00% | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | no | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | no | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 9.13% | [E03] | holders[0].percentage |
| Largest holder address | BZNokmZvG8N6rA3ja22ZbHYtaU6sJavc6tbVQkhQ4gS8 | [E03] | holders[0].address |
| Pools on first page | 20 | [E04] | len(data) |
| Deepest pool | hacked / SOL on pumpswap (BZNokmZvG8N6rA3ja22ZbHYtaU6sJavc6tbVQkhQ4gS8) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $30.3K | [E04] | max reserve_in_usd |
| Oldest listed pool age | 17.6 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Price spread across pools >= $10K liquidity | 139.43% | [E04] | (max - min) / min of the token's USD price (base or quote side) over pools with reserve >= $10K |
| Daily candles available (deepest pool) | 19 | [E05] | len(ohlcv_list) |
| Price change over 19 daily closes | 748.20% | [E05] | last close / first close - 1 |
| Max drawdown in window | 68.12% | [E05] | max over t of 1 - close_t / running peak |
| Daily volatility (stdev of log returns) | 63.49% | [E05] | sample stdev of ln(close_t / close_t-1) |
| Token program (Solana) | spl-token-2022 | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 950,028,862.89 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | metadataPointer, tokenMetadata | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | agree | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | agree | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.00% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/FK7bc3fR8UL8uogN2u8J9yEpEbQJKR7yKsp3G8rvpump | 2026-12-13T04:37:12.089Z | `670d30e522c51cbd...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/FK7bc3fR8UL8uogN2u8J9yEpEbQJKR7yKsp3G8rvpump/info | 2026-12-13T04:37:12.230Z | `c435d75059dd619b...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/FK7bc3fR8UL8uogN2u8J9yEpEbQJKR7yKsp3G8rvpump/top_holders | 2026-12-13T04:37:12.336Z | `fdf5591a53a30101...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/FK7bc3fR8UL8uogN2u8J9yEpEbQJKR7yKsp3G8rvpump/pools?page=1 | 2026-12-13T04:37:12.515Z | `8ae218c9e8b6bf15...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/BZNokmZvG8N6rA3ja22ZbHYtaU6sJavc6tbVQkhQ4gS8/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-13T04:37:12.697Z | `8a1209dfc3764c3d...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-13T04:37:12.738Z | `dc256bb400a3572d...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `f9450f0d34bf3cd346644ff3d3cd18f0ff9112f8ad7c07282db40c1198ada1d9`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
