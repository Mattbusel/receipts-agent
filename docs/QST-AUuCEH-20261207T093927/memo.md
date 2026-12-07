# Due-diligence memo: QuStream (QST)

Mint `AUuCEHQ7sm2i5GmaHrpE961voWcTY8U6mgrkhcV7pump` on Solana. Generated 2026-12-07T09:39:27.061Z by Receipts 0.1.0.

**Verdict: CAUTION** (policy `receipts-policy/1`; this is a data screen, not investment advice).

QuStream (QST) trades at $0.002445 [E01] with $132.0K [E01] of DEX liquidity and $342.7K [E01] of 24h volume. FDV is $2.45M [E01], so liquidity covers 5.40% [E01] of it. The top 10 of 3,690 [E02] holders own 29.19% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06]. Over the last 31 daily closes the price moved 78.16% [E05] with a max drawdown of 28.44% [E05].

## Findings

- **MEDIUM** DEX liquidity is below $250,000. (DEX liquidity, all pools: $132.0K [E01])
- **MEDIUM** Pools disagree on price by more than 5%. (Price spread across pools >= $10K liquidity: 759.43% [E04])

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | QuStream (QST) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.002445 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $2.45M | [E01] | data.attributes.fdv_usd |
| Market cap | $2.45M | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $132.0K | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $342.7K | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 999,954,974.5 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | qustream | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 2.60x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 5.40% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 45.3/100 | [E02] | data.attributes.gt_score |
| Holder count | 3,690 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 29.19% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | 0.00% | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | no | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | no | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 11.18% | [E03] | holders[0].percentage |
| Largest holder address | Hzqtup9rXkwi7ttt2qyPvCK2MxUuwcj3Hu3TmziftsxH | [E03] | holders[0].address |
| Pools on first page | 20 | [E04] | len(data) |
| Deepest pool | QST / SOL on raydium (CN5L4sc6NJEHYGcLX2Rdz9qk4FgTdphJVLWgjNGGovYQ) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $159.9K | [E04] | max reserve_in_usd |
| Oldest listed pool age | 650.6 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Price spread across pools >= $10K liquidity | 759.43% | [E04] | (max - min) / min of the token's USD price (base or quote side) over pools with reserve >= $10K |
| Daily candles available (deepest pool) | 31 | [E05] | len(ohlcv_list) |
| Price change over 31 daily closes | 78.16% | [E05] | last close / first close - 1 |
| Max drawdown in window | 28.44% | [E05] | max over t of 1 - close_t / running peak |
| Daily volatility (stdev of log returns) | 18.88% | [E05] | sample stdev of ln(close_t / close_t-1) |
| Token program (Solana) | spl-token | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 999,954,974.5 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | none | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | agree | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | agree | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.00% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/AUuCEHQ7sm2i5GmaHrpE961voWcTY8U6mgrkhcV7pump | 2026-12-07T09:39:08.167Z | `7d27abd15e61abec...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/AUuCEHQ7sm2i5GmaHrpE961voWcTY8U6mgrkhcV7pump/info | 2026-12-07T09:39:08.356Z | `d8cfe836ed341eb5...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/AUuCEHQ7sm2i5GmaHrpE961voWcTY8U6mgrkhcV7pump/top_holders | 2026-12-07T09:39:08.474Z | `1d190f8dee342290...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/AUuCEHQ7sm2i5GmaHrpE961voWcTY8U6mgrkhcV7pump/pools?page=1 | 2026-12-07T09:39:08.639Z | `3bf45d8308a5191e...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/CN5L4sc6NJEHYGcLX2Rdz9qk4FgTdphJVLWgjNGGovYQ/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-07T09:39:08.822Z | `6da4445be5562e38...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-07T09:39:08.854Z | `164009973b08eaa9...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `a6e25c59744eecfcd4558959167954c6ae0e55dc46040b4452440648e393561f`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
