# Due-diligence memo: Claudeligula (CALYPSO)

Mint `HSvdX4Z7UfMDcPtVZQtMNSDqchJqs6FAygCXuHCkpump` on Solana. Generated 2026-12-12T09:43:32.153Z by Receipts 0.1.0.

**Verdict: CAUTION** (policy `receipts-policy/1`; this is a data screen, not investment advice).

Claudeligula (CALYPSO) trades at $0.001770 [E01] with $83.7K [E01] of DEX liquidity and $8.93M [E01] of 24h volume. FDV is $1.74M [E01], so liquidity covers 4.81% [E01] of it. The top 10 of 4,791 [E02] holders own 17.52% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06]. Over the last 2 daily closes the price moved 39.16% [E05] with a max drawdown of 0.00% [E05].

## Findings

- **MEDIUM** 24h volume is more than 10x the pool liquidity: heavy churn, bots or wash trading are likely. (24h volume / liquidity: 106.70x [E01]; 24h DEX volume: $8.93M [E01]; DEX liquidity, all pools: $83.7K [E01])
- **MEDIUM** DEX liquidity is below $250,000. (DEX liquidity, all pools: $83.7K [E01])
- **MEDIUM** Oldest pool is younger than 3 days: no trading history to judge. (Oldest listed pool age: 0.6 days [E04])
- **MEDIUM** Pools disagree on price by more than 5%. (Price spread across pools >= $10K liquidity: 5.77% [E04])

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | Claudeligula (CALYPSO) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.001770 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $1.74M | [E01] | data.attributes.fdv_usd |
| Market cap | n/a | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $83.7K | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $8.93M | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 983,206,489.52 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | not listed | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 106.70x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 4.81% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 69.9/100 | [E02] | data.attributes.gt_score |
| Holder count | 4,791 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 17.52% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | 0.00% | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | unknown | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | unknown | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 4.23% | [E03] | holders[0].percentage |
| Largest holder address | 5enUU5Q6FZhMa643KRhX2UrXyfs4dtCrvj9S4uSEEGCh | [E03] | holders[0].address |
| Pools on first page | 20 | [E04] | len(data) |
| Deepest pool | CALYPSO / ANT on pumpswap (5enUU5Q6FZhMa643KRhX2UrXyfs4dtCrvj9S4uSEEGCh) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $138.1K | [E04] | max reserve_in_usd |
| Oldest listed pool age | 0.6 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Price spread across pools >= $10K liquidity | 5.77% | [E04] | (max - min) / min of the token's USD price (base or quote side) over pools with reserve >= $10K |
| Daily candles available (deepest pool) | 2 | [E05] | len(ohlcv_list) |
| Price change over 2 daily closes | 39.16% | [E05] | last close / first close - 1 |
| Max drawdown in window | 0.00% | [E05] | max over t of 1 - close_t / running peak |
| Daily volatility (stdev of log returns) | 0.00% | [E05] | sample stdev of ln(close_t / close_t-1) |
| Token program (Solana) | spl-token-2022 | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 983,206,489.52 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | metadataPointer, tokenMetadata | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | Coingecko unknown | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | Coingecko unknown | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.00% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/HSvdX4Z7UfMDcPtVZQtMNSDqchJqs6FAygCXuHCkpump | 2026-12-12T09:43:12.944Z | `d7eed9b1d5cae19d...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/HSvdX4Z7UfMDcPtVZQtMNSDqchJqs6FAygCXuHCkpump/info | 2026-12-12T09:43:13.068Z | `6347a76d0e4c0d19...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/HSvdX4Z7UfMDcPtVZQtMNSDqchJqs6FAygCXuHCkpump/top_holders | 2026-12-12T09:43:13.180Z | `871dcd7097a40877...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/HSvdX4Z7UfMDcPtVZQtMNSDqchJqs6FAygCXuHCkpump/pools?page=1 | 2026-12-12T09:43:13.366Z | `8ed3f3e5c3c60fd5...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/5enUU5Q6FZhMa643KRhX2UrXyfs4dtCrvj9S4uSEEGCh/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-12T09:43:13.501Z | `2603d3620de39dee...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-12T09:43:13.686Z | `ead2f1834f9bfa38...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `3e80ade7c3d6d366f8c3da3bd6ca0fb0382668e3b7dd92f2f2c2b204b63e247e`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
