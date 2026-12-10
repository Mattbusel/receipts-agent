# Due-diligence memo: ni hao cat (mihao)

Mint `4CxjZyMNoF1p6eXHXHv1TWpS2X47CuUmLwtGe18spump` on Solana. Generated 2026-12-10T03:16:05.979Z by Receipts 0.1.0.

**Verdict: CAUTION** (policy `receipts-policy/1`; this is a data screen, not investment advice).

ni hao cat (mihao) trades at $0.002686 [E01] with $246.6K [E01] of DEX liquidity and $768.4K [E01] of 24h volume. FDV is $2.53M [E01], so liquidity covers 9.76% [E01] of it. The top 10 of 48,747 [E02] holders own 25.76% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06]. Over the last 31 daily closes the price moved -80.92% [E05] with a max drawdown of 86.41% [E05].

## Findings

- **MEDIUM** DEX liquidity is below $250,000. (DEX liquidity, all pools: $246.6K [E01])
- **MEDIUM** Pools disagree on price by more than 5%. (Price spread across pools >= $10K liquidity: 10.89% [E04])
- **MEDIUM** Price fell more than 50% from its peak inside the window. (Max drawdown in window: 86.41% [E05]; Price change over 31 daily closes: -80.92% [E05])

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | ni hao cat (mihao) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.002686 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $2.53M | [E01] | data.attributes.fdv_usd |
| Market cap | $2.53M | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $246.6K | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $768.4K | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 940,792,958.49 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | ni-hao-cat-2 | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 3.12x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 9.76% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 85.7/100 | [E02] | data.attributes.gt_score |
| Holder count | 48,747 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 25.76% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | 3.44% | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | no | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | no | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 5.74% | [E03] | holders[0].percentage |
| Largest holder address | CLoF2bGdy6aMMHQJh9XRiPGsCLraa7vDGvTpzDaY6NWU | [E03] | holders[0].address |
| Pools on first page | 20 | [E04] | len(data) |
| Deepest pool | mihao / SOL on meteora (8N9bUK6zfZFmuGa4dEpeEoj9Cs4VZSxhdMCMtZALHR5z) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $206.0K | [E04] | max reserve_in_usd |
| Oldest listed pool age | 45.4 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Price spread across pools >= $10K liquidity | 10.89% | [E04] | (max - min) / min of the token's USD price (base or quote side) over pools with reserve >= $10K |
| Daily candles available (deepest pool) | 31 | [E05] | len(ohlcv_list) |
| Price change over 31 daily closes | -80.92% | [E05] | last close / first close - 1 |
| Max drawdown in window | 86.41% | [E05] | max over t of 1 - close_t / running peak |
| Daily volatility (stdev of log returns) | 18.85% | [E05] | sample stdev of ln(close_t / close_t-1) |
| Token program (Solana) | spl-token-2022 | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 940,792,937.9 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | metadataPointer, tokenMetadata | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | agree | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | agree | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.00% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/4CxjZyMNoF1p6eXHXHv1TWpS2X47CuUmLwtGe18spump | 2026-12-10T03:15:46.680Z | `0f6445d100e0f5e2...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/4CxjZyMNoF1p6eXHXHv1TWpS2X47CuUmLwtGe18spump/info | 2026-12-10T03:15:46.884Z | `482ccfe4959a2619...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/4CxjZyMNoF1p6eXHXHv1TWpS2X47CuUmLwtGe18spump/top_holders | 2026-12-10T03:15:47.024Z | `dc98ad1bea9d7cbf...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/4CxjZyMNoF1p6eXHXHv1TWpS2X47CuUmLwtGe18spump/pools?page=1 | 2026-12-10T03:15:47.284Z | `b4b4e6f693244781...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/8N9bUK6zfZFmuGa4dEpeEoj9Cs4VZSxhdMCMtZALHR5z/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-10T03:15:47.458Z | `85f0f2e8586b33ac...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-10T03:15:47.584Z | `2b55afebb52d5851...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `ab7e8221bb98acaeb25fdd927b38146f890644b4d97f25a6c2a1a55ffc5cfa95`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
