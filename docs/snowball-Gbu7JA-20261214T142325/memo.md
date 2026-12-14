# Due-diligence memo: snowball (snowball)

Mint `Gbu7JAKhTVtGyRryg8cYPiKNhonXpUqbrZuCDjfUpump` on Solana. Generated 2026-12-14T14:23:25.382Z by Receipts 0.1.0.

**Verdict: CAUTION** (policy `receipts-policy/1`; this is a data screen, not investment advice).

snowball (snowball) trades at $0.0007294 [E01] with $92.7K [E01] of DEX liquidity and $1.13M [E01] of 24h volume. FDV is $685.6K [E01], so liquidity covers 13.52% [E01] of it. The top 10 of 8,681 [E02] holders own 54.62% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06]. Over the last 31 daily closes the price moved 1123.92% [E05] with a max drawdown of 48.20% [E05].

## Findings

- **MEDIUM** 24h volume is more than 10x the pool liquidity: heavy churn, bots or wash trading are likely. (24h volume / liquidity: 12.15x [E01]; 24h DEX volume: $1.13M [E01]; DEX liquidity, all pools: $92.7K [E01])
- **MEDIUM** DEX liquidity is below $250,000. (DEX liquidity, all pools: $92.7K [E01])
- **MEDIUM** Top 10 holders own more than 50% of supply (may include locks, vesting or exchange wallets: check the addresses). (Top 10 holders' share: 54.62% [E02]; Largest holder address: LdAtNgFho3gKdHLHmCXGqrpgpMqeeSYR9xwKh1RD7Ww [E03])

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | snowball (snowball) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.0007294 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $685.6K | [E01] | data.attributes.fdv_usd |
| Market cap | $685.6K | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $92.7K | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $1.13M | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 939,944,354.85 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | snowball-3 | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 12.15x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 13.52% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 39.1/100 | [E02] | data.attributes.gt_score |
| Holder count | 8,681 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 54.62% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | 0.00% | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | no | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | no | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 25.92% | [E03] | holders[0].percentage |
| Largest holder address | LdAtNgFho3gKdHLHmCXGqrpgpMqeeSYR9xwKh1RD7Ww | [E03] | holders[0].address |
| Pools on first page | 20 | [E04] | len(data) |
| Deepest pool | snowball / SOL on pumpswap (4KfHWqcSJWsrTq19FLzFYm3cGN4oASAj7ZCiUoFx16KS) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $135.5K | [E04] | max reserve_in_usd |
| Oldest listed pool age | 360.9 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Daily candles available (deepest pool) | 31 | [E05] | len(ohlcv_list) |
| Price change over 31 daily closes | 1123.92% | [E05] | last close / first close - 1 |
| Max drawdown in window | 48.20% | [E05] | max over t of 1 - close_t / running peak |
| Daily volatility (stdev of log returns) | 50.72% | [E05] | sample stdev of ln(close_t / close_t-1) |
| Token program (Solana) | spl-token-2022 | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 939,944,354.85 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | metadataPointer, tokenMetadata | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | agree | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | agree | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.00% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/Gbu7JAKhTVtGyRryg8cYPiKNhonXpUqbrZuCDjfUpump | 2026-12-14T14:23:06.446Z | `617eda3424e52781...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/Gbu7JAKhTVtGyRryg8cYPiKNhonXpUqbrZuCDjfUpump/info | 2026-12-14T14:23:06.568Z | `08d14549ea141b01...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/Gbu7JAKhTVtGyRryg8cYPiKNhonXpUqbrZuCDjfUpump/top_holders | 2026-12-14T14:23:06.727Z | `023134e6edf9aeff...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/Gbu7JAKhTVtGyRryg8cYPiKNhonXpUqbrZuCDjfUpump/pools?page=1 | 2026-12-14T14:23:06.922Z | `1f8724d61fbe7cad...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/4KfHWqcSJWsrTq19FLzFYm3cGN4oASAj7ZCiUoFx16KS/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-14T14:23:07.161Z | `c662c96a7c0bae30...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-14T14:23:07.199Z | `9f49571f5412e566...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `41b131dc0326bd63816db914021ad9fdcbd8d87aba706cffffe95eb92a3f8c96`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
