# Due-diligence memo: AgenC (AgenC)

Mint `5yC9BM8KUsJTPbWPLfA2N8qH1s9V8DQ3Vcw1G6Jdpump` on Solana. Generated 2026-12-16T21:10:55.339Z by Receipts 0.1.0.

**Verdict: CAUTION** (policy `receipts-policy/1`; this is a data screen, not investment advice).

AgenC (AgenC) trades at $0.004189 [E01] with $335.1K [E01] of DEX liquidity and $19.73M [E01] of 24h volume. FDV is $4.19M [E01], so liquidity covers 8.01% [E01] of it. The top 10 of 10,467 [E02] holders own 56.79% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06]. Over the last 31 daily closes the price moved 326.89% [E05] with a max drawdown of 34.97% [E05].

## Findings

- **MEDIUM** 24h volume is more than 10x the pool liquidity: heavy churn, bots or wash trading are likely. (24h volume / liquidity: 58.87x [E01]; 24h DEX volume: $19.73M [E01]; DEX liquidity, all pools: $335.1K [E01])
- **MEDIUM** Pools disagree on price by more than 5%. (Price spread across pools >= $10K liquidity: 5.29% [E04])
- **MEDIUM** Top 10 holders own more than 50% of supply (may include locks, vesting or exchange wallets: check the addresses). (Top 10 holders' share: 56.79% [E02]; Largest holder address: 9SY5i5pMdzu4vK5vouUrYcyERfK1bpY5y3bs9HUDk6ra [E03])

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | AgenC (AgenC) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.004189 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $4.19M | [E01] | data.attributes.fdv_usd |
| Market cap | $4.19M | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $335.1K | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $19.73M | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 999,096,280.99 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | agenc | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 58.87x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 8.01% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 64.9/100 | [E02] | data.attributes.gt_score |
| Holder count | 10,467 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 56.79% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | 4.87% | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | no | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | no | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 30.03% | [E03] | holders[0].percentage |
| Largest holder address | 9SY5i5pMdzu4vK5vouUrYcyERfK1bpY5y3bs9HUDk6ra | [E03] | holders[0].address |
| Pools on first page | 20 | [E04] | len(data) |
| Deepest pool | AgenC / SOL on pumpswap (BUMh6YebpBvAh4by4oTGJUvzQ9CvH6dqPgrZvXFDMwC1) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $246.4K | [E04] | max reserve_in_usd |
| Oldest listed pool age | 294.9 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Price spread across pools >= $10K liquidity | 5.29% | [E04] | (max - min) / min of the token's USD price (base or quote side) over pools with reserve >= $10K |
| Daily candles available (deepest pool) | 31 | [E05] | len(ohlcv_list) |
| Price change over 31 daily closes | 326.89% | [E05] | last close / first close - 1 |
| Max drawdown in window | 34.97% | [E05] | max over t of 1 - close_t / running peak |
| Daily volatility (stdev of log returns) | 18.89% | [E05] | sample stdev of ln(close_t / close_t-1) |
| Token program (Solana) | spl-token-2022 | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 999,095,546.99 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | metadataPointer, tokenMetadata | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | agree | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | agree | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.00% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/5yC9BM8KUsJTPbWPLfA2N8qH1s9V8DQ3Vcw1G6Jdpump | 2026-12-16T21:10:36.191Z | `5448613dc6768240...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/5yC9BM8KUsJTPbWPLfA2N8qH1s9V8DQ3Vcw1G6Jdpump/info | 2026-12-16T21:10:36.332Z | `bfd683eef65560c0...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/5yC9BM8KUsJTPbWPLfA2N8qH1s9V8DQ3Vcw1G6Jdpump/top_holders | 2026-12-16T21:10:36.462Z | `c1359b9d52bfab72...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/5yC9BM8KUsJTPbWPLfA2N8qH1s9V8DQ3Vcw1G6Jdpump/pools?page=1 | 2026-12-16T21:10:36.666Z | `7d730735248820e6...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/BUMh6YebpBvAh4by4oTGJUvzQ9CvH6dqPgrZvXFDMwC1/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-16T21:10:36.965Z | `53c5dc3e6c6433e1...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-16T21:10:37.042Z | `e6273c23ef9b3b4e...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `65c1fd3d6198bb0f4916ffdc23e4c8a497ecb5d717514c0749fc5235453b1c60`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
