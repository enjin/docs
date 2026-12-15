---
title: "Enjin Blockchain Nodes"
pagination_label: "Enjin Blockchain Nodes"
slug: "../about-enjin-blockchain-nodes"
description: "Choose the right Enjin Blockchain node: a Relaychain node, a Matrixchain node, an archive node or a validator."
---

A node connects to Enjin Blockchain, keeps its own copy of the chain and answers requests over RPC. This section covers running one yourself.

:::tip Most games and apps don't need a node
The [Enjin Platform](/05-enjin-platform/05-enjin-platform.md) is a hosted API that reads the chain and sends transactions for you.
:::

## Which Node Do I Need?

| You want to                                                                              | Run                              | Guide |
|------------------------------------------------------------------------------------------|----------------------------------|-------|
| Work with NFTs, tokens, fuel tanks or the marketplace through your own endpoint          | Matrixchain node                 | [Run a Matrixchain Node](/02-guides/02-blockchain/02-running-nodes/01-enjin-blockchain-nodes/03-run-matrixchain-node.md) |
| Work with staking or nomination pools through your own endpoint                          | Relaychain node                  | [Run a Relaychain Node](/02-guides/02-blockchain/02-running-nodes/01-enjin-blockchain-nodes/02-run-relaychain-node.md) |
| Look up balances or other state from any point in the past                               | Either node, in archive mode     | [Archive Node](#archive-node) |
| Produce blocks on Enjin Relaychain and earn staking rewards                              | Relaychain node, plus bonded ENJ | [Set Up a Validator](/02-guides/02-blockchain/02-running-nodes/02-operating-relaychain-validator/01-running-a-validator.md) |

Check the [node requirements](/02-guides/02-blockchain/02-running-nodes/01-enjin-blockchain-nodes/01-running-a-node.md) before you start.

## Node Types

### RPC Node

The default. It serves your application over HTTP and WebSocket. It keeps recent state only, so it can't answer questions such as "what was this balance last year?".

### Archive Node

An RPC node that keeps the state of every past block. Block explorers, analytics and accounting tools need one. It uses much more disk space. Both node guides show the option that turns it on.

### Validator

A validator is a Relaychain node with ENJ bonded to it. It produces and checks blocks on Enjin Relaychain. You set up and sync a Relaychain node first, then register it as a validator. Mistakes can cost you part of your stake, so read the [validator guide](/02-guides/02-blockchain/02-running-nodes/02-operating-relaychain-validator/01-running-a-validator.md) in full first.

To earn staking rewards without running a server, [join a nomination pool](/02-guides/02-blockchain/01-relaychain/04-joining-nomination-pools.md).

### Collator

Collators produce blocks on Enjin Matrixchain. Running your own collator is not available at the moment.
