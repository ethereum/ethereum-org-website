---
title: Indexing and querying Ethereum data
description: Find deposits for a vault share owner using Ethereum logs, query the same records in a database, and keep the results accurate when blocks change.
lang: en
---

Alice holds 10 shares in a vault. Did she receive them in one deposit, two smaller deposits, or a transfer from another account? The vault's `balanceOf` function gives you the same answer in all three cases. To show Alice her deposit history, you need the events the vault recorded.

**Indexing** means organizing onchain data so your application can look it up efficiently. A **query** asks a specific question about that data. Here we'll find the deposits that issued shares to Alice, first by asking a node and then by searching a database.

## Prerequisites {#prerequisites}

Read about [events and logs](/developers/docs/smart-contracts/anatomy/#events-and-logs) and [how applications query Ethereum nodes](/developers/docs/apis/json-rpc/). The examples use JavaScript and a small database table.

## Find deposits for a share owner {#find-deposits}

An [ERC-4626 vault](/developers/docs/standards/tokens/erc-4626/) accepts tokens and issues shares in return. Suppose a contract deposits tokens on Alice's behalf. In the vault's [Deposit event](/developers/docs/standards/tokens/erc-4626/#deposit-event), the contract is the `sender` and Alice is the `owner`. Searching for Alice as the sender would miss these deposits.

Use [`eth_getLogs`](/developers/docs/apis/json-rpc/#eth-getlogs) to retrieve matching logs through an [Ethereum JavaScript provider](https://eips.ethereum.org/EIPS/eip-1193). Pass `vault` and `owner` as 20-byte addresses starting with `0x` and both block numbers as hexadecimal strings.

```js
function depositsFor(provider, vault, owner, fromBlock, toBlock) {
  const depositTopic =
    "0xdcbc1c05240f31ff3ad067ef1ee35ce4997762752e3a095284754544f4c709d7"
  const ownerTopic = "0x" + owner.slice(2).padStart(64, "0")
  const topics = [depositTopic, null, ownerTopic]
  const filter = { address: vault, fromBlock, toBlock, topics }
  return provider.request({ method: "eth_getLogs", params: [filter] })
}
```

On a test chain, `await depositsFor(provider, vault, alice, "0x1", "0x2")` searches blocks 1 and 2 for Alice's address. The vault address limits the search to one contract. The [topics](https://docs.soliditylang.org/en/latest/abi-spec.html#events) are searchable fields whose order matters.

1. `depositTopic` is the Keccak-256 hash of `Deposit(address,address,uint256,uint256)`, the event signature.
2. `null` matches any sender.
3. `ownerTopic` matches Alice's address, padded on the left with zeros to fill 32 bytes.

The log's `data` field holds two unsigned integers. The first 32 bytes give the amount of assets and the next 32 give the number of shares, each in its smallest unit.

## Store one row per log {#store-one-row-per-log}

In block 2, a contract calls `deposit` and then `mint` for Alice in a single transaction. [Both calls emit a Deposit event](https://eips.ethereum.org/EIPS/eip-4626#events). Here, each call gives Alice 5 shares for 5 units of the asset. The exchange rate can change.

| Log index | Assets | Shares |
| --- | --- | --- |
| 2 | 5 | 5 |
| 5 | 5 | 5 |

Both logs have the same transaction hash, topics and data. If you keep only one row per transaction, Alice's history will show just 5 of the 10 shares she received.

Why does the log index jump from 2 to 5? `logIndex` counts every log in the block, including the token transfers your filter skipped. Use the chain ID, block hash and log index together as a unique key. Reading the block twice should still leave two deposits.

## Query an index {#query-an-index}

An **indexer** is a program that reads and stores data as blocks arrive. For a deposit history, save the decoded fields and the unique key alongside the vault address, block number and transaction hash. Use a consistent address format and store block numbers and log indexes as integers so they sort correctly.

This **Structured Query Language (SQL)** query reads a `deposits` table that tracks the current chain. Use the same network, addresses and block range as before, passing the block numbers as integers.

```sql
SELECT block_number, transaction_hash, log_index, assets, shares
FROM deposits
WHERE chain_id = :chain_id AND vault = :vault AND owner = :owner
  AND block_number BETWEEN :first_block AND :last_block
ORDER BY block_number, log_index
```

## Keep the history up to date {#keep-history-up-to-date}

Split long histories into smaller requests if your provider limits the block range. After processing blocks 1 through 100, start the next request at 101. Save the last processed block's number and hash in the same database transaction as the rows. Advance this checkpoint even when a successful request finds no matches.

Recent blocks can be replaced in a **chain reorganization**. Suppose a new block 2 contains no deposits for Alice. Adding new rows alone leaves both old deposits on her screen.

- If you can wait for [finality](/developers/docs/consensus-mechanisms/pos/#finality), use `"finalized"` as the upper limit for `eth_getLogs`.
- For more recent results, keep each [block's hash and parent hash](/developers/docs/apis/json-rpc/#eth-getblockbynumber). When you resume, check the hash at the last height you saved. Block 2 can change before block 3 arrives.

If the hash has changed or the next block's parent hash differs from the hash you saved, find the last block both histories share. Undo later changes and process the replacement blocks. Alice's history should now be empty.

## Choose how to query {#choose-how-to-query}

- **Query a node directly** for a short history or an occasional lookup. You can run your own node or rely on a provider for complete results.
- **Run an indexer** for frequent searches or totals across many blocks. You control the data model and pay for storage and updates.
- **Use an existing index** if a hosted service or a decentralized indexing network covers your contracts. Check which events it includes and the last block it processed. An empty result could mean the indexer hasn't reached the deposit yet.

## Further reading {#further-reading}

- [Compare indexing tools and query services](/developers/docs/data-and-analytics/)
- [Explore transactions with a block explorer](/developers/docs/data-and-analytics/block-explorers/)
- [Querying logs for a specific block hash](https://eips.ethereum.org/EIPS/eip-234)
