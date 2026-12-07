# Due-diligence memo: QUANTUM SAFE BITCOIN (QBTC)

Mint `6XEE4YaxNArfMdh9KMqen9UgpwuMSCydY2mB5o31pump` on Solana. Generated 2026-12-07T09:38:48.247Z by Receipts 0.1.0.

**Verdict: HIGH RISK** (policy `receipts-policy/1`; this is a data screen, not investment advice).

QUANTUM SAFE BITCOIN (QBTC) trades at $0.0001767 [E01] with $14.2K [E01] of DEX liquidity and $319.7K [E01] of 24h volume. FDV is $174.3K [E01], so liquidity covers 8.12% [E01] of it. The top 10 of 1,345 [E02] holders own 27.95% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06]. Over the last 2 daily closes the price moved 13.67% [E05] with a max drawdown of 0.00% [E05].

## Findings

- **HIGH** DEX liquidity is below $50,000. (DEX liquidity, all pools: $14.2K [E01])
- **MEDIUM** 24h volume is more than 10x the pool liquidity: heavy churn, bots or wash trading are likely. (24h volume / liquidity: 22.58x [E01]; 24h DEX volume: $319.7K [E01]; DEX liquidity, all pools: $14.2K [E01])
- **MEDIUM** Oldest pool is younger than 3 days: no trading history to judge. (Oldest listed pool age: 0.7 days [E04])

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | QUANTUM SAFE BITCOIN (QBTC) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.0001767 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $174.3K | [E01] | data.attributes.fdv_usd |
| Market cap | n/a | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $14.2K | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $319.7K | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 986,624,950.15 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | not listed | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 22.58x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 8.12% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 38.4/100 | [E02] | data.attributes.gt_score |
| Holder count | 1,345 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 27.95% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | 0.12% | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | no | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | no | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 8.37% | [E03] | holders[0].percentage |
| Largest holder address | 8XCYgR5xjribxgmvmLeGD6xtKXwLHfVE9A9bYcJSQUHa | [E03] | holders[0].address |
| Pools on first page | 2 | [E04] | len(data) |
| Deepest pool | QBTC / SOL on pumpswap (8XCYgR5xjribxgmvmLeGD6xtKXwLHfVE9A9bYcJSQUHa) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $27.4K | [E04] | max reserve_in_usd |
| Oldest listed pool age | 0.7 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Daily candles available (deepest pool) | 2 | [E05] | len(ohlcv_list) |
| Price change over 2 daily closes | 13.67% | [E05] | last close / first close - 1 |
| Max drawdown in window | 0.00% | [E05] | max over t of 1 - close_t / running peak |
| Daily volatility (stdev of log returns) | 0.00% | [E05] | sample stdev of ln(close_t / close_t-1) |
| Token program (Solana) | spl-token-2022 | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 986,624,848.16 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | metadataPointer, tokenMetadata | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | agree | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | agree | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.00% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/6XEE4YaxNArfMdh9KMqen9UgpwuMSCydY2mB5o31pump | 2026-12-07T09:38:29.393Z | `9b08e9a84233e99f...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/6XEE4YaxNArfMdh9KMqen9UgpwuMSCydY2mB5o31pump/info | 2026-12-07T09:38:29.570Z | `700bf665ef2cfbf2...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/6XEE4YaxNArfMdh9KMqen9UgpwuMSCydY2mB5o31pump/top_holders | 2026-12-07T09:38:29.688Z | `fb18aedcc97864eb...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/6XEE4YaxNArfMdh9KMqen9UgpwuMSCydY2mB5o31pump/pools?page=1 | 2026-12-07T09:38:29.842Z | `f3df676f3819142a...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/8XCYgR5xjribxgmvmLeGD6xtKXwLHfVE9A9bYcJSQUHa/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-07T09:38:30.048Z | `8a8b227bfd488352...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-07T09:38:30.075Z | `43243215a0c5d8ce...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `bd72d7674d83df8182200d02000e55f6d6d52e79b562ba52a233377d9f8e1bc4`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
