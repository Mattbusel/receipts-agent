# Receipts

**A Solana token due-diligence agent that shows its receipts.**

Give it a mint address, or let it watch Coingecko's trending and new Solana pools on its own. For each token it pulls Coingecko onchain data and reads the mint account straight from Solana, checks the two sources against each other, applies a written risk policy, and publishes a memo where **every number cites the exact API response it came from**. The responses are stored byte-for-byte and hashed, and the memo is signed twice: with a post-quantum hybrid signature ([qstate](https://github.com/Mattbusel/qstate): ML-DSA + SLH-DSA, FIPS 204/205) and with the agent's Solana Ed25519 key.

Then anyone can run `receipts verify` and check, without trusting the agent, that:

1. every stored response still hashes to the value in the signed index,
2. every fact recomputes exactly from those bytes (no invented or edited numbers),
3. the findings and verdict follow from the facts and the signed policy,
4. the human-readable memo is exactly what the signed payload renders to,
5. both signatures verify.

For LLM agents it adds a **grounding gate**: `check_claims` takes a model's draft answer and tells it which numbers are backed by the memo (with the evidence ids to cite) and which ones it made up.

Live memos, published by the agent itself from GitHub Actions: **https://mattbusel.github.io/receipts-agent/**

Built for Long Tail, the Coingecko API x Superteam Solana hackathon (AI Agents track). Everything in this repo was written during the hackathon (repo created December 7, 2026).

## Example

```
$ node bin/receipts.js dd JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN
[receipts] ...: Coingecko token, info, holders, pools
[receipts] ...: daily OHLCV of JUP / SOL
[receipts] ...: Solana mint account and largest token accounts
{ "verdict": "CAUTION", "findings": 2, "evidence": 6, "facts": 37, "digest": "..." }
```

The memo (`memo.md`, `memo.html`, `memo.json`, `evidence/`) reads like this:

> Jupiter (JUP) trades at $0.2139 [E01] with $3.17M [E01] of DEX liquidity and $6.37M [E01] of 24h volume. FDV is $1.47B [E01], so liquidity covers 0.22% [E01] of it. The top 10 of 825,001 [E02] holders own 64.68% [E02] of supply. On-chain, the mint authority is none (revoked) [E06] and the freeze authority is none (revoked) [E06].
>
> - **MEDIUM** On-chain DEX liquidity is under 1% of FDV (centralized-exchange depth is not counted). (Liquidity / FDV: 0.22% [E01] ...)

```
$ node bin/receipts.js verify memos/JUP-JUPyiw-20261207T...
PASS  evidence files match their signed SHA-256 hashes  (6 responses)
PASS  facts algorithm version receipts-facts/1 is supported
PASS  every fact recomputes from the evidence  (37 facts)
PASS  findings and verdict follow from the facts and the signed policy  (CAUTION)
PASS  memo.md is exactly what the payload renders to
PASS  memo.html is exactly what the payload renders to
PASS  digest = SHA-256 of the canonical payload
PASS  post-quantum signature (ML-DSA-65 + SLH-DSA-SHA2-128s, qstate) verifies
PASS  Solana Ed25519 signature verifies

VALID memo ... (verdict: CAUTION)
```

Change one number in `memo.json`, one byte of an evidence file, or one word of `memo.md`, and the matching check fails (see `test/verify.test.js`).

```
$ node bin/receipts.js check memos/JUP-... "JUP trades at $0.21 with $3.17M of DEX liquidity; the top 10 hold 64.68%; FDV is $2.5B."
SUPPORTED   $0.21   = Price (Coingecko onchain) $0.2139 [E01]
SUPPORTED   $3.17M  = DEX liquidity, all pools $3.17M [E01]
IGNORED     10
SUPPORTED   64.68%  = Top 10 holders' share 64.68% [E02]
UNSUPPORTED $2.5B

NOT GROUNDED: $2.5B not found in the memo's facts
```

## Screenshots

![A signed memo: every figure links to its evidence](docs/img/memo.png)
![receipts verify](docs/img/verify.png)
![receipts check: the grounding gate catches an invented FDV](docs/img/check.png)
![Memos the agent published on its own](docs/img/index.png)

## About the signatures: qstate

[qstate](https://github.com/Mattbusel/qstate) is Tensorust's Rust library for hybrid post-quantum signatures: FIPS 204 ML-DSA combined with FIPS 205 SLH-DSA, so a signature holds as long as either scheme does. Its CI validates both halves against NIST ACVP test vectors (pinned ACVP-Server commit) and fuzzes its decoders on every run; it supports 51 parameter suites (36 hybrid, 3 ML-DSA, 12 SLH-DSA) and publishes measured benchmarks in the repo. The same library runs the paid qstate notary on Base mainnet (https://qstate.tensorust.com, x402). Receipts uses its WebAssembly build with the `ML-DSA-65 + SLH-DSA-SHA2-128s` suite (11 KB signatures, about 0.4 s to sign in WASM); set `RECEIPTS_QSTATE_SUITE` to pick another.

## How it works

```
 trending / new pools ──> discover ──> pick tokens (liquidity floor, not seen in 24h)
                                            │
 Coingecko onchain API ─┐                   v
   token, info,          ├──> Evidence (E01..En: raw bytes + SHA-256 + request + time)
   top_holders, pools,   │           │
   pool OHLCV            │           v
 Solana RPC ────────────┘     facts.js  (pure function of the evidence: 35+ facts, each with evidence ids
   getAccountInfo(mint),            │    and a one-line derivation)
   getTokenLargestAccounts          v
                               policy.js (written thresholds -> findings -> verdict)
                                    │
                                    v
           payload ── SHA-256 ── qstate hybrid PQ signature + Solana Ed25519 signature
                                    │
                                    v
             memo.json / memo.md / memo.html / evidence/  ──>  docs/ site, agent-log.jsonl, optional Discord alert,
                                                               optional Solana Memo-program anchor
```

Checks it runs (policy `receipts-policy/1`, stored in every memo):

| Check | Source | Severity |
|---|---|---|
| Mint authority live | Solana mint account | high |
| Freeze authority live | Solana mint account | high |
| Token-2022 permanent delegate / default-frozen accounts | Solana mint account | high |
| Token-2022 transfer hook / transfer fee | Solana mint account | medium |
| Honeypot flag | Coingecko token info | high |
| DEX liquidity under $50K / $250K | Coingecko token | high / medium |
| Liquidity under 1% of FDV | Coingecko token | medium |
| 24h volume more than 10x liquidity (churn / wash trading) | Coingecko token | medium |
| Top 10 holders over 50% / 80% | Coingecko token info | medium / high |
| Developer wallet over 10% | Coingecko token info | medium |
| Oldest pool younger than 3 days | Coingecko pools | medium |
| Pools disagree on price by more than 5% | Coingecko pools | medium |
| Drawdown over 50% in the window | Coingecko pool OHLCV | medium |
| GeckoTerminal score under 30 | Coingecko token info | medium |
| Coingecko and the chain disagree (mint / freeze authority, decimals, supply over 1%) | both | medium |

The verdict is `HIGH RISK`, `CAUTION` or `NO RED FLAGS FOUND`. It is a data screen, not investment advice.

## How Coingecko API is used

Coingecko is the agent's market and token data source. Per token it calls:

- `GET /onchain/networks/solana/tokens/{mint}`: price, FDV, market cap, total DEX liquidity, 24h volume, supply, decimals
- `GET /onchain/networks/solana/tokens/{mint}/info`: holder count and distribution, GeckoTerminal score, mint/freeze authority flags, honeypot flag, developer holding
- `GET /onchain/networks/solana/tokens/{mint}/top_holders`: largest holders
- `GET /onchain/networks/solana/tokens/{mint}/pools`: every pool's liquidity, price, volume and creation time (price spread, pool age)
- `GET /onchain/networks/solana/pools/{pool}/ohlcv/day`: daily candles of the deepest pool (return, drawdown, volatility)

For discovery (`watch`) it calls `GET /onchain/networks/solana/trending_pools` and `GET /onchain/networks/solana/new_pools`.

Every response is kept as evidence, so each figure in a memo links to the call that produced it. Coingecko data is attributed on every page the agent publishes.

## How Solana is used

- **On-chain data.** The agent reads each token's mint account from Solana mainnet (`getAccountInfo`, jsonParsed) for the mint and freeze authorities, supply, decimals, the token program and Token-2022 extensions (permanent delegate, transfer hook, transfer fee, default account state), and `getTokenLargestAccounts` for holder concentration when the RPC allows it. These reads are evidence too, and they are cross-checked against Coingecko's view of the same token.
- **Solana identity.** Every memo is signed by the agent's Solana Ed25519 keypair, so its author is an ordinary Solana address that anyone can verify.
- **Anchoring (optional).** `--anchor` writes `receipts:v1:<digest>` to the SPL Memo program from the agent's address and records the transaction in the memo; `verify` then checks the transaction carries the digest and was signed by the memo's Solana key. Devnet by default; `RECEIPTS_ANCHOR_CLUSTER=mainnet-beta` anchors on mainnet (one 5,000-lamport fee per memo). The public demo has no anchors yet: the devnet RPC faucet is closed and the agent address is unfunded.

## Quick start

Requirements: Node.js 20+ and a Coingecko API key (Demo works; the hackathon Analyst key adds `top_holders` and higher limits).

```
git clone https://github.com/Mattbusel/receipts-agent && cd receipts-agent
npm install
cp .env.example .env        # put your key in CG_PRO_API_KEY (or CG_DEMO_API_KEY)
node bin/receipts.js dd <mint>                  # one token
node bin/receipts.js watch --cycles 1           # one autonomous pass over trending/new pools
node bin/receipts.js verify memos/<folder>      # verify any memo
node bin/receipts.js check memos/<folder> "draft answer with numbers"
npm test                                        # offline tests, no key needed
```

On first run the agent creates its keys in `.agent/keys.json` (gitignored), or reads `RECEIPTS_QSTATE_SEED` (64 hex chars) and `RECEIPTS_SOLANA_SECRET` (base58 64-byte secret key) from the environment. `node bin/receipts.js whoami` prints its Solana address and post-quantum key fingerprint.

Set `SOLANA_RPC_URL` to your own RPC for the holder cross-check: the public endpoint rate-limits `getTokenLargestAccounts`. Set `RECEIPTS_DISCORD_WEBHOOK` to have `watch` post each verdict to a Discord channel.

## Use it from an AI agent (MCP)

```
claude mcp add receipts -- node /path/to/receipts-agent/bin/receipts.js mcp
```

Tools:

- `due_diligence(mint, anchor?)`: run the investigation; returns verdict, findings and facts with evidence ids
- `check_claims(text, folder)`: grounding gate for the model's draft answer
- `verify_memo(folder)`: full verification
- `recent_memos(limit?)`: what the agent has published

## Runs on its own

`.github/workflows/agent.yml` runs one `watch` cycle every 6 hours on GitHub Actions, commits the new signed memos to `docs/`, and GitHub Pages serves them at https://mattbusel.github.io/receipts-agent/. The decision log (`docs/agent-log.jsonl`) records every token the agent looked at and why it investigated or skipped it.

## Files

```
bin/receipts.js      CLI
src/agent.js         investigate, decide, sign, publish; watch loop; site index
src/coingecko.js     Coingecko client (records evidence)
src/solana.js        Solana RPC reads (records evidence)
src/evidence.js      evidence recorder
src/facts.js         facts: pure function of the evidence
src/policy.js        written risk policy -> findings + verdict
src/memo.js          markdown / html renderers (pure functions of the payload)
src/sign.js          qstate hybrid PQ signature + Solana Ed25519
src/verify.js        verifier
src/claims.js        grounding gate for LLM drafts
src/anchor.js        SPL Memo anchoring
src/mcp.js           MCP server (stdio)
src/qstate/          qstate compiled to WebAssembly (from github.com/Mattbusel/qstate-notary, MIT)
test/                offline tests with a real signed memo as fixture
```

## Limits

- The verdict is only as good as the data and the policy. It flags risk signals; it does not prove a token is safe.
- `top_holders` and the holder distribution come from Coingecko; the on-chain holder cross-check needs an RPC that serves `getTokenLargestAccounts`.
- The Ed25519 signature is there so a memo also verifies with standard Solana tooling; the post-quantum signature keeps it verifiable if Ed25519 is ever broken.

Market data provided by [CoinGecko](https://www.coingecko.com/en/api).

## License

MIT. Copyright (c) 2026 Tensorust LLC.
