// Anchor a memo digest on Solana with the SPL Memo program, signed by the agent's Solana key.
// Default cluster is devnet (free SOL from the faucet). Set RECEIPTS_ANCHOR_CLUSTER=mainnet-beta and fund the agent
// address to anchor on mainnet (one memo transaction costs the 5,000-lamport base fee).
import { Connection, Keypair, PublicKey, Transaction, TransactionInstruction, LAMPORTS_PER_SOL, clusterApiUrl } from "@solana/web3.js";

export const MEMO_PROGRAM = new PublicKey("MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr");
export const memoText = (digestHex) => `receipts:v1:${digestHex}`;

function connection(cluster) {
  const url = process.env.RECEIPTS_ANCHOR_RPC || clusterApiUrl(cluster);
  return new Connection(url, "confirmed");
}

export async function anchorDigest(keys, digestHex, cluster = process.env.RECEIPTS_ANCHOR_CLUSTER || "devnet") {
  const conn = connection(cluster);
  const payer = Keypair.fromSecretKey(Uint8Array.from(keys.solana.secret64));
  let bal = await conn.getBalance(payer.publicKey);
  if (bal < 10000 && cluster === "devnet") {
    const sig = await conn.requestAirdrop(payer.publicKey, LAMPORTS_PER_SOL / 10);
    await conn.confirmTransaction(sig, "confirmed");
    bal = await conn.getBalance(payer.publicKey);
  }
  if (bal < 10000) throw new Error(`agent address ${payer.publicKey.toBase58()} has ${bal} lamports on ${cluster}; fund it to anchor`);
  const ix = new TransactionInstruction({ programId: MEMO_PROGRAM, keys: [{ pubkey: payer.publicKey, isSigner: true, isWritable: false }], data: Buffer.from(memoText(digestHex), "utf8") });
  const tx = new Transaction().add(ix);
  tx.feePayer = payer.publicKey;
  const { blockhash, lastValidBlockHeight } = await conn.getLatestBlockhash("confirmed");
  tx.recentBlockhash = blockhash;
  tx.sign(payer);
  const signature = await conn.sendRawTransaction(tx.serialize());
  await conn.confirmTransaction({ signature, blockhash, lastValidBlockHeight }, "confirmed");
  const q = cluster === "mainnet-beta" ? "" : `?cluster=${cluster}`;
  return { cluster, signature, explorer: `https://explorer.solana.com/tx/${signature}${q}`, memo: memoText(digestHex), signer: payer.publicKey.toBase58() };
}

/** Check an anchor: the transaction exists, carries our memo text, and was signed by the memo's Solana signer. */
export async function checkAnchor(anchor, digestHex, expectedSigner) {
  const conn = connection(anchor.cluster);
  const tx = await conn.getTransaction(anchor.signature, { maxSupportedTransactionVersion: 0, commitment: "confirmed" });
  if (!tx) return { ok: false, reason: "transaction not found" };
  const keys = tx.transaction.message.staticAccountKeys ?? tx.transaction.message.accountKeys;
  const signer = keys[0].toBase58();
  const logs = (tx.meta?.logMessages ?? []).join("\n");
  const hasMemo = logs.includes(memoText(digestHex));
  return { ok: hasMemo && signer === expectedSigner && !tx.meta?.err, signer, hasMemo, slot: tx.slot, blockTime: tx.blockTime };
}
