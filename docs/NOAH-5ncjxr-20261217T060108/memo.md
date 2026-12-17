# Due-diligence memo: TryNoah.ai (NOAH)

Mint `5ncjxroYnJJ9DaXQA3gCNRCVDx6XgdioHb1BCXxrcMYt` on Solana. Generated 2026-12-17T06:01:08.489Z by Receipts 0.1.0.

**Verdict: CAUTION** (policy `receipts-policy/1`; this is a data screen, not investment advice).

TryNoah.ai (NOAH) trades at $0.002132 [E01] with $51.4K [E01] of DEX liquidity and $2.33M [E01] of 24h volume. FDV is $2.13M [E01], so liquidity covers 2.41% [E01] of it. The top 10 of 851 [E02] holders own 46.37% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06]. Over the last 2 daily closes the price moved 46.44% [E05] with a max drawdown of 0.00% [E05].

## Findings

- **MEDIUM** 24h volume is more than 10x the pool liquidity: heavy churn, bots or wash trading are likely. (24h volume / liquidity: 45.40x [E01]; 24h DEX volume: $2.33M [E01]; DEX liquidity, all pools: $51.4K [E01])
- **MEDIUM** DEX liquidity is below $250,000. (DEX liquidity, all pools: $51.4K [E01])
- **MEDIUM** Oldest pool is younger than 3 days: no trading history to judge. (Oldest listed pool age: 0.5 days [E04])

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | TryNoah.ai (NOAH) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.002132 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $2.13M | [E01] | data.attributes.fdv_usd |
| Market cap | n/a | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $51.4K | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $2.33M | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 1,000,000,000 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | not listed | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 45.40x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 2.41% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 75.8/100 | [E02] | data.attributes.gt_score |
| Holder count | 851 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 46.37% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | 0.00% | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | no | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | no | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 15.00% | [E03] | holders[0].percentage |
| Largest holder address | 2Yenz9UV9Z2RKHjV2dEKhsQoWRSBngUVtXVM4kFSeGPW | [E03] | holders[0].address |
| Pools on first page | 11 | [E04] | len(data) |
| Deepest pool | NOAH / SOL on raydium (CbKy3PzQogvsYe5TyBPd2edUYVJrtXf1KXmQE2WGzK9n) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $140.5K | [E04] | max reserve_in_usd |
| Oldest listed pool age | 0.5 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Daily candles available (deepest pool) | 2 | [E05] | len(ohlcv_list) |
| Price change over 2 daily closes | 46.44% | [E05] | last close / first close - 1 |
| Max drawdown in window | 0.00% | [E05] | max over t of 1 - close_t / running peak |
| Daily volatility (stdev of log returns) | 0.00% | [E05] | sample stdev of ln(close_t / close_t-1) |
| Token program (Solana) | spl-token-2022 | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 999,997,800.29 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | metadataPointer, tokenMetadata | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | agree | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | agree | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.00% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/5ncjxroYnJJ9DaXQA3gCNRCVDx6XgdioHb1BCXxrcMYt | 2026-12-17T06:00:49.402Z | `a6b29dbb5cac6d5c...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/5ncjxroYnJJ9DaXQA3gCNRCVDx6XgdioHb1BCXxrcMYt/info | 2026-12-17T06:00:49.587Z | `01ec6f556eeed442...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/5ncjxroYnJJ9DaXQA3gCNRCVDx6XgdioHb1BCXxrcMYt/top_holders | 2026-12-17T06:00:49.733Z | `a67e5f0c0a9699aa...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/5ncjxroYnJJ9DaXQA3gCNRCVDx6XgdioHb1BCXxrcMYt/pools?page=1 | 2026-12-17T06:00:49.889Z | `660b49cdc76f1779...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/CbKy3PzQogvsYe5TyBPd2edUYVJrtXf1KXmQE2WGzK9n/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-17T06:00:50.021Z | `8fc8471ca2c89024...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-17T06:00:50.097Z | `7bd2d8c1a0a8d210...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `993b9a667e44fa9f3a2b1617a9f37a7e4e78ab029a4edad03389a8188e4b31da`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
