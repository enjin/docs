---
title: "Enjin Blockchain"
slug: "infrastructure"
description: "Enjin Blockchain is made up of Enjin Relaychain, which handles security, staking and governance, and Enjin Matrixchain, where NFTs, fuel tanks and the marketplace live."
---

import GlossaryTerm from '@site/src/components/GlossaryTerm';

## What is Enjin Blockchain?

Enjin Blockchain is a Layer 1 network with NFT functionality built into the protocol. Collections, tokens, fee subsidies and marketplace listings are native features of the network.

It is made up of two networks that work together: Enjin <GlossaryTerm id="relaychain" /> and Enjin <GlossaryTerm id="matrixchain" />.

![](/img/components/blockchain-infrastructure/1.png)

|                 | Enjin Relaychain                  | Enjin Matrixchain                     |
|-----------------|-----------------------------------|---------------------------------------|
| Role            | Security, staking and governance  | NFTs, fuel tanks and the marketplace  |
| Blocks made by  | Validators                        | Collators                             |
| You use it to   | Stake ENJ and vote                | Create, manage and transfer tokens    |

## Enjin Relaychain {#enjin-relaychain}

Enjin Relaychain secures the network. Each <GlossaryTerm id="validator" /> stakes ENJ, produces Enjin Relaychain blocks and validates the blocks produced on Enjin Matrixchain. It uses nominated proof of stake.

Enjin Relaychain handles:

- **Staking:** ENJ holders <GlossaryTerm id="stake" /> through nomination pools. See [Validator Staking](/04-enjin-blockchain/02-enjin-relaychain/01-validator-staking.md) and [Slashing](/04-enjin-blockchain/02-enjin-relaychain/03-slashing.md).
- **Governance:** ENJ holders vote on referenda, including runtime upgrades.

Guides:

- [Staking Integration Guide](/02-guides/02-blockchain/01-relaychain/02-staking-integrtion-guide.md)
- [Creating Nomination Pools](/02-guides/02-blockchain/01-relaychain/03-creating-nomination-pools.md)
- [Joining Nomination Pools](/02-guides/02-blockchain/01-relaychain/04-joining-nomination-pools.md)
- [Running a Validator](/02-guides/02-blockchain/02-running-nodes/02-operating-relaychain-validator/01-running-a-validator.md)

## Enjin Matrixchain {#enjin-matrixchain}

Enjin Matrixchain is the network where collections, tokens and marketplace listings live. Its blocks are produced by collators and validated by the Enjin Relaychain validators.

Its main features come from three pallets:

- **[MultiTokens Pallet](/04-enjin-blockchain/03-enjin-matrixchain/01-multitoken-pallet.md):** Collections and tokens, fungible and non-fungible, with attributes, freezing and ENJ infusion.
- **[Fuel Tanks Pallet](/04-enjin-blockchain/03-enjin-matrixchain/02-fuel-tank-pallet.md):** Pools of ENJ that pay transaction fees on behalf of your users.
- **[Marketplace Pallet](/04-enjin-blockchain/03-enjin-matrixchain/03-marketplace-pallet.md):** Listings, auctions and offers, with royalties enforced by the protocol.

## ENJ on Both Networks {#enj}

[Enjin Coin](/06-enjin-products/02-enjin-coin.md) (ENJ) is the native coin of both networks. It pays transaction fees and storage deposits, and it is the coin used for staking and governance. ENJ can be teleported between Enjin Relaychain and Enjin Matrixchain.

## Mainnet and Canary {#networks}

Enjin Blockchain has a mainnet and a public <GlossaryTerm id="testnet" /> called <GlossaryTerm id="canary" />. Each has its own Relaychain and Matrixchain.

| Network | Use                      | Coin                                                                                                   |
|---------|--------------------------|--------------------------------------------------------------------------------------------------------|
| Enjin   | Production               | ENJ                                                                                                    |
| Canary  | Development and testing  | cENJ, free from the [built-in faucet](/01-getting-started/04-using-the-enjin-platform.md#canary-faucet) |

## Building on Enjin Blockchain {#building}

- **Through the Enjin Platform:** The [Enjin Platform](/05-enjin-platform/05-enjin-platform.md) is a hosted GraphQL API that builds, signs and tracks transactions for you. Most games and apps start here. See the [Quick Start Guide](/01-getting-started/02-quick-start-guide.md).
- **Directly:** Run your own node and talk to the network over RPC. See [Enjin Blockchain Nodes](/02-guides/02-blockchain/02-running-nodes/01-enjin-blockchain-nodes/01-enjin-blockchain-nodes.md) and [Running the Enjin Indexer](/02-guides/02-blockchain/03-running-enjin-indexer.md).
