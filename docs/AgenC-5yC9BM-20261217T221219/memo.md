# Due-diligence memo: AgenC (AgenC)

Mint `5yC9BM8KUsJTPbWPLfA2N8qH1s9V8DQ3Vcw1G6Jdpump` on Solana. Generated 2026-12-17T22:12:19.465Z by Receipts 0.1.0.

**Verdict: CAUTION** (policy `receipts-policy/1`; this is a data screen, not investment advice).

AgenC (AgenC) trades at $0.002876 [E01] with $278.6K [E01] of DEX liquidity and $4.77M [E01] of 24h volume. FDV is $2.87M [E01], so liquidity covers 9.70% [E01] of it. The top 10 of 10,976 [E02] holders own 58.86% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06]. Over the last 31 daily closes the price moved 206.77% [E05] with a max drawdown of 32.03% [E05].

## Findings

- **MEDIUM** 24h volume is more than 10x the pool liquidity: heavy churn, bots or wash trading are likely. (24h volume / liquidity: 17.13x [E01]; 24h DEX volume: $4.77M [E01]; DEX liquidity, all pools: $278.6K [E01])
- **MEDIUM** Top 10 holders own more than 50% of supply (may include locks, vesting or exchange wallets: check the addresses). (Top 10 holders' share: 58.86% [E02]; Largest holder address: 9SY5i5pMdzu4vK5vouUrYcyERfK1bpY5y3bs9HUDk6ra [E03])

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | AgenC (AgenC) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.002876 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $2.87M | [E01] | data.attributes.fdv_usd |
| Market cap | $2.87M | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $278.6K | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $4.77M | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 999,085,636.38 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | agenc | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 17.13x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 9.70% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 81.3/100 | [E02] | data.attributes.gt_score |
| Holder count | 10,976 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 58.86% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | 5.36% | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | no | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | no | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 30.03% | [E03] | holders[0].percentage |
| Largest holder address | 9SY5i5pMdzu4vK5vouUrYcyERfK1bpY5y3bs9HUDk6ra | [E03] | holders[0].address |
| Pools on first page | 20 | [E04] | len(data) |
| Deepest pool | AgenC / SOL on pumpswap (BUMh6YebpBvAh4by4oTGJUvzQ9CvH6dqPgrZvXFDMwC1) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $213.7K | [E04] | max reserve_in_usd |
| Oldest listed pool age | 295.9 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Price spread across pools >= $10K liquidity | 2.87% | [E04] | (max - min) / min of the token's USD price (base or quote side) over pools with reserve >= $10K |
| Daily candles available (deepest pool) | 31 | [E05] | len(ohlcv_list) |
| Price change over 31 daily closes | 206.77% | [E05] | last close / first close - 1 |
| Max drawdown in window | 32.03% | [E05] | max over t of 1 - close_t / running peak |
| Daily volatility (stdev of log returns) | 18.05% | [E05] | sample stdev of ln(close_t / close_t-1) |
| Token program (Solana) | spl-token-2022 | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 999,085,472.19 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | metadataPointer, tokenMetadata | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | agree | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | agree | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.00% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/5yC9BM8KUsJTPbWPLfA2N8qH1s9V8DQ3Vcw1G6Jdpump | 2026-12-17T22:11:59.803Z | `4ab8dc2c53ebc1ce...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/5yC9BM8KUsJTPbWPLfA2N8qH1s9V8DQ3Vcw1G6Jdpump/info | 2026-12-17T22:11:59.961Z | `e3ee99f3ad93e918...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/5yC9BM8KUsJTPbWPLfA2N8qH1s9V8DQ3Vcw1G6Jdpump/top_holders | 2026-12-17T22:12:00.107Z | `216610dde0a6caf9...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/5yC9BM8KUsJTPbWPLfA2N8qH1s9V8DQ3Vcw1G6Jdpump/pools?page=1 | 2026-12-17T22:12:00.308Z | `be3c695df333d5ae...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/BUMh6YebpBvAh4by4oTGJUvzQ9CvH6dqPgrZvXFDMwC1/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-17T22:12:00.499Z | `0720d3afedc0e5bc...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-17T22:12:00.676Z | `b2e77e105f689627...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `fa9b837f12883d25f1cb99df83c3a38812381e02de511a86c9fb1fd93bad61b5`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
