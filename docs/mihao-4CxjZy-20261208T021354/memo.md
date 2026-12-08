# Due-diligence memo: ni hao cat (mihao)

Mint `4CxjZyMNoF1p6eXHXHv1TWpS2X47CuUmLwtGe18spump` on Solana. Generated 2026-12-08T02:13:54.434Z by Receipts 0.1.0.

**Verdict: CAUTION** (policy `receipts-policy/1`; this is a data screen, not investment advice).

ni hao cat (mihao) trades at $0.003273 [E01] with $249.3K [E01] of DEX liquidity and $1.04M [E01] of 24h volume. FDV is $3.08M [E01], so liquidity covers 8.10% [E01] of it. The top 10 of 49,011 [E02] holders own 25.33% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06]. Over the last 31 daily closes the price moved 642.21% [E05] with a max drawdown of 86.35% [E05].

## Findings

- **MEDIUM** DEX liquidity is below $250,000. (DEX liquidity, all pools: $249.3K [E01])
- **MEDIUM** Price fell more than 50% from its peak inside the window. (Max drawdown in window: 86.35% [E05]; Price change over 31 daily closes: 642.21% [E05])

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | ni hao cat (mihao) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.003273 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $3.08M | [E01] | data.attributes.fdv_usd |
| Market cap | $3.08M | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $249.3K | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $1.04M | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 940,793,461.26 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | ni-hao-cat-2 | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 4.16x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 8.10% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 89.1/100 | [E02] | data.attributes.gt_score |
| Holder count | 49,011 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 25.33% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | 3.41% | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | no | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | no | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 5.74% | [E03] | holders[0].percentage |
| Largest holder address | CLoF2bGdy6aMMHQJh9XRiPGsCLraa7vDGvTpzDaY6NWU | [E03] | holders[0].address |
| Pools on first page | 20 | [E04] | len(data) |
| Deepest pool | mihao / SOL on pumpswap (Ho1aSG6WGH1FfXdEHrK2f4Ggt1Hoxo9s5jcLMDqeyeBz) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $217.6K | [E04] | max reserve_in_usd |
| Oldest listed pool age | 43.4 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Price spread across pools >= $10K liquidity | 1.18% | [E04] | (max - min) / min of the token's USD price (base or quote side) over pools with reserve >= $10K |
| Daily candles available (deepest pool) | 31 | [E05] | len(ohlcv_list) |
| Price change over 31 daily closes | 642.21% | [E05] | last close / first close - 1 |
| Max drawdown in window | 86.35% | [E05] | max over t of 1 - close_t / running peak |
| Daily volatility (stdev of log returns) | 64.74% | [E05] | sample stdev of ln(close_t / close_t-1) |
| Token program (Solana) | spl-token-2022 | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 940,793,461.26 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | metadataPointer, tokenMetadata | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | agree | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | agree | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.00% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/4CxjZyMNoF1p6eXHXHv1TWpS2X47CuUmLwtGe18spump | 2026-12-08T02:13:34.992Z | `728957887a7cac7e...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/4CxjZyMNoF1p6eXHXHv1TWpS2X47CuUmLwtGe18spump/info | 2026-12-08T02:13:35.106Z | `560d7d8ab089e5bd...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/4CxjZyMNoF1p6eXHXHv1TWpS2X47CuUmLwtGe18spump/top_holders | 2026-12-08T02:13:35.213Z | `3f601aa58cd9ebc5...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/4CxjZyMNoF1p6eXHXHv1TWpS2X47CuUmLwtGe18spump/pools?page=1 | 2026-12-08T02:13:35.413Z | `40e8c279d757e63d...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/Ho1aSG6WGH1FfXdEHrK2f4Ggt1Hoxo9s5jcLMDqeyeBz/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-08T02:13:35.611Z | `39d47d1ecae29a9f...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-08T02:13:35.743Z | `959c7461bcfae20b...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `593191c0af852fe4c3cbaeeb7575c1df4b77993516f1b6f9d536a1029dbbb8a4`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
