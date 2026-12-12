# Due-diligence memo: Heartbeat (BEAT)

Mint `3yEaiiDXzAsvSkEpoksMH6UPMhoMym1bwDTfqyd4pump` on Solana. Generated 2026-12-12T09:43:12.177Z by Receipts 0.1.0.

**Verdict: CAUTION** (policy `receipts-policy/1`; this is a data screen, not investment advice).

Heartbeat (BEAT) trades at $0.0007013 [E01] with $53.9K [E01] of DEX liquidity and $6.90M [E01] of 24h volume. FDV is $662.3K [E01], so liquidity covers 8.14% [E01] of it. The top 10 of 4,507 [E02] holders own 22.74% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06].

## Findings

- **MEDIUM** 24h volume is more than 10x the pool liquidity: heavy churn, bots or wash trading are likely. (24h volume / liquidity: 128.13x [E01]; 24h DEX volume: $6.90M [E01]; DEX liquidity, all pools: $53.9K [E01])
- **MEDIUM** DEX liquidity is below $250,000. (DEX liquidity, all pools: $53.9K [E01])
- **MEDIUM** Oldest pool is younger than 3 days: no trading history to judge. (Oldest listed pool age: 0.2 days [E04])

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | Heartbeat (BEAT) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.0007013 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $662.3K | [E01] | data.attributes.fdv_usd |
| Market cap | n/a | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $53.9K | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $6.90M | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 944,276,968.34 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | not listed | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 128.13x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 8.14% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 68.3/100 | [E02] | data.attributes.gt_score |
| Holder count | 4,507 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 22.74% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | 0.00% | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | no | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | no | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 5.31% | [E03] | holders[0].percentage |
| Largest holder address | 12y22NrWKkEM7evms59xr8VFcBoLu1aqspmtv77DQXv2 | [E03] | holders[0].address |
| Pools on first page | 20 | [E04] | len(data) |
| Deepest pool | BEAT / SOL on pumpswap (12y22NrWKkEM7evms59xr8VFcBoLu1aqspmtv77DQXv2) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $68.6K | [E04] | max reserve_in_usd |
| Oldest listed pool age | 0.2 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Price spread across pools >= $10K liquidity | 4.96% | [E04] | (max - min) / min of the token's USD price (base or quote side) over pools with reserve >= $10K |
| Daily candles available (deepest pool) | 1 | [E05] | len(ohlcv_list) |
| Token program (Solana) | spl-token-2022 | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 943,188,380.22 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | metadataPointer, tokenMetadata | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | agree | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | agree | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.12% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/3yEaiiDXzAsvSkEpoksMH6UPMhoMym1bwDTfqyd4pump | 2026-12-12T09:42:52.860Z | `125111dca8e5c79d...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/3yEaiiDXzAsvSkEpoksMH6UPMhoMym1bwDTfqyd4pump/info | 2026-12-12T09:42:53.002Z | `8dcd074d77d19694...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/3yEaiiDXzAsvSkEpoksMH6UPMhoMym1bwDTfqyd4pump/top_holders | 2026-12-12T09:42:53.109Z | `b93c87f72a6cd132...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/3yEaiiDXzAsvSkEpoksMH6UPMhoMym1bwDTfqyd4pump/pools?page=1 | 2026-12-12T09:42:53.293Z | `a2b0e675b9082115...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/12y22NrWKkEM7evms59xr8VFcBoLu1aqspmtv77DQXv2/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-12T09:42:53.423Z | `90d540af1d6f0e85...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-12T09:42:53.547Z | `750e30fb817853c8...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `732f5b8a1b62fad8dd4af932c8b41969257bc6146ad8b8b9965324254cc0e6cb`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
