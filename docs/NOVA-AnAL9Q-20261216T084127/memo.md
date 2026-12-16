# Due-diligence memo: nova popstar (NOVA)

Mint `AnAL9QQBFE3QiAnVDUXFUSutaNXei4msP6sV1npQpump` on Solana. Generated 2026-12-16T08:41:27.904Z by Receipts 0.1.0.

**Verdict: HIGH RISK** (policy `receipts-policy/1`; this is a data screen, not investment advice).

nova popstar (NOVA) trades at $0.0003642 [E01] with $26.6K [E01] of DEX liquidity and $785.7K [E01] of 24h volume. FDV is $344.3K [E01], so liquidity covers 7.71% [E01] of it. The top 10 of 1,384 [E02] holders own 27.47% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06]. Over the last 7 daily closes the price moved 1038.82% [E05] with a max drawdown of 38.30% [E05].

## Findings

- **HIGH** DEX liquidity is below $50,000. (DEX liquidity, all pools: $26.6K [E01])
- **MEDIUM** 24h volume is more than 10x the pool liquidity: heavy churn, bots or wash trading are likely. (24h volume / liquidity: 29.58x [E01]; 24h DEX volume: $785.7K [E01]; DEX liquidity, all pools: $26.6K [E01])

## Facts

| Fact | Value | Evidence | How it is computed |
|---|---|---|---|
| Name / symbol (Coingecko) | nova popstar (NOVA) | [E01] | data.attributes.name, .symbol |
| Price (Coingecko onchain) | $0.0003642 | [E01] | data.attributes.price_usd |
| Fully diluted valuation | $344.3K | [E01] | data.attributes.fdv_usd |
| Market cap | $344.3K | [E01] | data.attributes.market_cap_usd (null when Coingecko has no circulating supply) |
| DEX liquidity, all pools | $26.6K | [E01] | data.attributes.total_reserve_in_usd |
| 24h DEX volume | $785.7K | [E01] | data.attributes.volume_usd.h24 |
| Total supply (Coingecko) | 945,589,453.11 | [E01] | data.attributes.normalized_total_supply |
| Coingecko coin page | nova-popstar | [E01] | data.attributes.coingecko_coin_id |
| 24h volume / liquidity | 29.58x | [E01] | volume_usd.h24 / total_reserve_in_usd |
| Liquidity / FDV | 7.71% | [E01] | total_reserve_in_usd / fdv_usd x 100 |
| GeckoTerminal score | 35.5/100 | [E02] | data.attributes.gt_score |
| Holder count | 1,384 | [E02] | data.attributes.holders.count |
| Top 10 holders' share | 27.47% | [E02] | data.attributes.holders.distribution_percentage.top_10 |
| Developer wallet holding | 0.00% | [E02] | data.attributes.developer_holding_percentage |
| Mint authority (Coingecko) | no | [E02] | data.attributes.mint_authority |
| Freeze authority (Coingecko) | no | [E02] | data.attributes.freeze_authority |
| Honeypot flag (Coingecko) | unknown | [E02] | data.attributes.is_honeypot |
| Largest holder's share | 6.40% | [E03] | holders[0].percentage |
| Largest holder address | 4DNqigiczGitsusk9pkBZfQnWfV2STZbWLVYHzxpMGPv | [E03] | holders[0].address |
| Pools on first page | 20 | [E04] | len(data) |
| Deepest pool | NOVA / SOL on pumpswap (4DNqigiczGitsusk9pkBZfQnWfV2STZbWLVYHzxpMGPv) | [E04] | max reserve_in_usd |
| Deepest pool liquidity | $44.4K | [E04] | max reserve_in_usd |
| Oldest listed pool age | 5.5 days | [E04] | evidence fetched_at - min(pool_created_at) |
| Price spread across pools >= $10K liquidity | 0.73% | [E04] | (max - min) / min of the token's USD price (base or quote side) over pools with reserve >= $10K |
| Daily candles available (deepest pool) | 7 | [E05] | len(ohlcv_list) |
| Price change over 7 daily closes | 1038.82% | [E05] | last close / first close - 1 |
| Max drawdown in window | 38.30% | [E05] | max over t of 1 - close_t / running peak |
| Daily volatility (stdev of log returns) | 77.95% | [E05] | sample stdev of ln(close_t / close_t-1) |
| Token program (Solana) | spl-token-2022 | [E06] | result.value.data.program |
| Mint authority (Solana mint account) | none (revoked) | [E06] | parsed.info.mintAuthority |
| Freeze authority (Solana mint account) | none (revoked) | [E06] | parsed.info.freezeAuthority |
| Supply (Solana mint account) | 945,589,453.11 | [E06] | parsed.info.supply / 10^decimals |
| Token-2022 extensions | metadataPointer, tokenMetadata | [E06] | parsed.info.extensions[].extension |
| Mint authority: Coingecko vs chain | agree | [E02][E06] | token_info.mint_authority ('yes'/'no') vs mintAuthority != null |
| Freeze authority: Coingecko vs chain | agree | [E02][E06] | token_info.freeze_authority vs freezeAuthority != null |
| Supply difference: Coingecko vs chain | 0.00% | [E01][E06] | \|cg normalized_total_supply - chain supply\| / chain supply |
| Decimals: Coingecko vs chain | agree | [E01][E06] | cg decimals == chain decimals |

## Evidence

Every response below is stored byte-for-byte in `evidence/` and hashed into the signed payload.

| Id | Source | Request | Fetched (UTC) | SHA-256 |
|---|---|---|---|---|
| E01 | coingecko | GET /onchain/networks/solana/tokens/AnAL9QQBFE3QiAnVDUXFUSutaNXei4msP6sV1npQpump | 2026-12-16T08:41:08.652Z | `ad5a2624daf83b50...` |
| E02 | coingecko | GET /onchain/networks/solana/tokens/AnAL9QQBFE3QiAnVDUXFUSutaNXei4msP6sV1npQpump/info | 2026-12-16T08:41:08.796Z | `bc9175cc0308e2c2...` |
| E03 | coingecko | GET /onchain/networks/solana/tokens/AnAL9QQBFE3QiAnVDUXFUSutaNXei4msP6sV1npQpump/top_holders | 2026-12-16T08:41:08.912Z | `9b33a9d89e16e5db...` |
| E04 | coingecko | GET /onchain/networks/solana/tokens/AnAL9QQBFE3QiAnVDUXFUSutaNXei4msP6sV1npQpump/pools?page=1 | 2026-12-16T08:41:09.077Z | `88751f68a0c43035...` |
| E05 | coingecko | GET /onchain/networks/solana/pools/4DNqigiczGitsusk9pkBZfQnWfV2STZbWLVYHzxpMGPv/ohlcv/day?aggregate=1&limit=31&currency=usd&token=base | 2026-12-16T08:41:09.203Z | `42b383cba36f6da5...` |
| E06 | solana-rpc | POST getAccountInfo https://api.mainnet-beta.solana.com/ | 2026-12-16T08:41:09.296Z | `0437650fd96d7a6f...` |

## Signatures

- Payload digest (SHA-256 of canonical JSON): `64623661be7aef291d0884d124f167f3600e5b8ac1819378d0b402fc6ca43f8d`
- Post-quantum: ML-DSA-65 + SLH-DSA-SHA2-128s via qstate, key fingerprint `de5da54fe090083f32d90e02d67c82b02fe84ac06fc863155976eb682139ab2b`, FIPS context `receipts.memo.v1`
- Solana Ed25519: agent address `ESSaePaaAgtScxLB7K5mZUSg4mvJV1kNyTYyBmsFnYXx`

Verify: `node bin/receipts.js verify <this folder>` re-hashes the evidence, recomputes every fact and finding from it, re-renders this file, and checks both signatures.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api). On-chain state read from Solana mainnet.
