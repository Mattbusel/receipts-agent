# Due-diligence memo: Brume (BRUME)

Mint `6rSz9pv4bBiNKu8vp6o53SLH6mcLkNhoTHUgVHrZpump` on Solana. Generated 2026-12-13T21:51:42.629Z by Receipts 0.1.0.

**Verdict: HIGH RISK** (policy `receipts-policy/1`; this is a data screen, not investment advice).

Brume (BRUME) trades at $0.00006730 [E01] with $10.1K [E01] of DEX liquidity and $1.53M [E01] of 24h volume. FDV is $66.8K [E01], so liquidity covers 15.16% [E01] of it. The top 10 of 1,160 [E02] holders own 35.32% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06].

## Findings

- **HIGH** DEX liquidity is below $50,000. (DEX liquidity, all pools: $10.1K [E01])
- **MEDIUM** 24h volume is more than 10x the pool liquidity: heavy churn, bots or wash trading are likely. (24h volume / liquidity: 150.53x [E01]; 24h DEX volume: $1.53M [E01]; DEX liquidity, all pools: $10.1K [E01])
- **MEDIUM** Coingecko's supply differs from the chain by more than 1%. (Supply difference: Coingecko vs chain: 1.74% [E01][E06]; Total supply (Coingecko): 992,901,502.36 [E01]; Supply (Solana mint account): 975,965,592.98 [E06])
- **MEDIUM** Oldest pool is younger than 3 days: no trading history to judge. (Oldest listed pool age: 0.5 days [E04])

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | Brume (BRUME) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.00006730 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $66.8K | [E01] | data.attributes.fdv_usd |
| Market cap | n/a | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $10.1K | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $1.53M | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 992,901,502.36 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | not listed | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 150.53x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 15.16% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 64.4/100 | [E02] | data.attributes.gt_score |
| Holder count | 1,160 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 35.32% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | 0.00% | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | no | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | no | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 14.40% | [E03] | holders[0].percentage |
| Largest holder address | A98T6KbEJwYEdeQu9D5xr8nXraRRhR8PrivxSZiTssFm | [E03] | holders[0].address |
| Pools on first page | 20 | [E04] | len(data) |
| Deepest pool | BRUME / SOL on pumpswap (A98T6KbEJwYEdeQu9D5xr8nXraRRhR8PrivxSZiTssFm) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $17.7K | [E04] | max reserve_in_usd |
| Oldest listed pool age | 0.5 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Daily candles available (deepest pool) | 1 | [E05] | len(ohlcv_list) |
| Token program (Solana) | spl-token-2022 | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 975,965,592.98 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | metadataPointer, tokenMetadata | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | agree | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | agree | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 1.74% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/6rSz9pv4bBiNKu8vp6o53SLH6mcLkNhoTHUgVHrZpump | 2026-12-13T21:51:23.638Z | `cb218e271e1fff0c...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/6rSz9pv4bBiNKu8vp6o53SLH6mcLkNhoTHUgVHrZpump/info | 2026-12-13T21:51:23.778Z | `c03f398e536ad2aa...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/6rSz9pv4bBiNKu8vp6o53SLH6mcLkNhoTHUgVHrZpump/top_holders | 2026-12-13T21:51:23.903Z | `767e32ebeffea5ff...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/6rSz9pv4bBiNKu8vp6o53SLH6mcLkNhoTHUgVHrZpump/pools?page=1 | 2026-12-13T21:51:24.121Z | `ef3948713a759412...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/A98T6KbEJwYEdeQu9D5xr8nXraRRhR8PrivxSZiTssFm/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-13T21:51:24.268Z | `500177aba071b531...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-13T21:51:24.355Z | `47f11bd920a77853...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `f2eb1bff9031b239de19178d09162d6c9a1c5884aa7f3b67a99387540d05cf24`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
