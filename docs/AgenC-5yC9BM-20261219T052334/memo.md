# Due-diligence memo: AgenC (AgenC)

Mint `5yC9BM8KUsJTPbWPLfA2N8qH1s9V8DQ3Vcw1G6Jdpump` on Solana. Generated 2026-12-19T05:23:34.161Z by Receipts 0.1.0.

**Verdict: CAUTION** (policy `receipts-policy/1`; this is a data screen, not investment advice).

AgenC (AgenC) trades at $0.003286 [E01] with $271.8K [E01] of DEX liquidity and $1.45M [E01] of 24h volume. FDV is $3.28M [E01], so liquidity covers 8.28% [E01] of it. The top 10 of 11,098 [E02] holders own 58.61% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06]. Over the last 31 daily closes the price moved 345.98% [E05] with a max drawdown of 29.45% [E05].

## Findings

- **MEDIUM** Top 10 holders own more than 50% of supply (may include locks, vesting or exchange wallets: check the addresses). (Top 10 holders' share: 58.61% [E02]; Largest holder address: 9SY5i5pMdzu4vK5vouUrYcyERfK1bpY5y3bs9HUDk6ra [E03])

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | AgenC (AgenC) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.003286 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $3.28M | [E01] | data.attributes.fdv_usd |
| Market cap | $3.28M | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $271.8K | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $1.45M | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 999,081,838.18 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | agenc | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 5.35x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 8.28% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 85.7/100 | [E02] | data.attributes.gt_score |
| Holder count | 11,098 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 58.61% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | 5.49% | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | no | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | no | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 30.03% | [E03] | holders[0].percentage |
| Largest holder address | 9SY5i5pMdzu4vK5vouUrYcyERfK1bpY5y3bs9HUDk6ra | [E03] | holders[0].address |
| Pools on first page | 20 | [E04] | len(data) |
| Deepest pool | AgenC / SOL on pumpswap (BUMh6YebpBvAh4by4oTGJUvzQ9CvH6dqPgrZvXFDMwC1) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $233.8K | [E04] | max reserve_in_usd |
| Oldest listed pool age | 297.2 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Price spread across pools >= $10K liquidity | 2.64% | [E04] | (max - min) / min of the token's USD price (base or quote side) over pools with reserve >= $10K |
| Daily candles available (deepest pool) | 31 | [E05] | len(ohlcv_list) |
| Price change over 31 daily closes | 345.98% | [E05] | last close / first close - 1 |
| Max drawdown in window | 29.45% | [E05] | max over t of 1 - close_t / running peak |
| Daily volatility (stdev of log returns) | 17.02% | [E05] | sample stdev of ln(close_t / close_t-1) |
| Token program (Solana) | spl-token-2022 | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 999,081,838.18 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | metadataPointer, tokenMetadata | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | agree | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | agree | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.00% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/5yC9BM8KUsJTPbWPLfA2N8qH1s9V8DQ3Vcw1G6Jdpump | 2026-12-19T05:23:14.235Z | `9d9473c8ab5f7992...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/5yC9BM8KUsJTPbWPLfA2N8qH1s9V8DQ3Vcw1G6Jdpump/info | 2026-12-19T05:23:14.379Z | `1a9d4f768523d789...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/5yC9BM8KUsJTPbWPLfA2N8qH1s9V8DQ3Vcw1G6Jdpump/top_holders | 2026-12-19T05:23:14.493Z | `0da03688e3f24a82...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/5yC9BM8KUsJTPbWPLfA2N8qH1s9V8DQ3Vcw1G6Jdpump/pools?page=1 | 2026-12-19T05:23:14.708Z | `8031c909bcc3f1e6...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/BUMh6YebpBvAh4by4oTGJUvzQ9CvH6dqPgrZvXFDMwC1/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-19T05:23:15.124Z | `b0d37c658899bc8c...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-19T05:23:15.293Z | `88f25b68ee4a5dcd...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `cb436853d3e926d6e674e9f0ee710b88b49bb008a2e5d644775bbc5f077db567`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
