---
title: "Enjin Coin"
slug: "enjin-coin"
description: "Enjin Coin (ENJ) is the native coin of Enjin Blockchain. It pays transaction fees and storage deposits, and is used for staking, governance and ENJ infusion."
---

import GlossaryTerm from '@site/src/components/GlossaryTerm';

Enjin Coin (ENJ) is the native coin of the <GlossaryTerm id="enjin_blockchain" />. It exists on both Enjin Relaychain and Enjin Matrixchain, and can be teleported between them.

## What ENJ Is Used For

- **Transaction fees:** Every transaction pays its <GlossaryTerm id="transaction_fees" /> in ENJ. A [fuel tank](/02-guides/01-platform/02-managing-users/04-using-fuel-tanks.md) can pay fees on behalf of your users.
- **Storage deposits:** Creating collections, tokens and attributes reserves ENJ as a <GlossaryTerm id="storage_deposit" />.
- **ENJ infusion:** ENJ can be locked inside a <GlossaryTerm id="multitoken" /> as its backing value. See [ENJ Infusion](#enj-infusion) below.
- **Staking:** ENJ is staked in nomination pools on Enjin Relaychain. See [Validator Staking](/04-enjin-blockchain/02-enjin-relaychain/01-validator-staking.md).
- **Governance:** ENJ holders vote on referenda.

## Forms of ENJ

- **ENJ:** The native coin on the Enjin mainnet.
- **cENJ:** The testnet version of ENJ, used on the Enjin Canary testnet. It is free from the [built-in Canary faucet](/01-getting-started/04-using-the-enjin-platform.md#canary-faucet) in the Platform UI and works like ENJ for fees, deposits and minting.
- **sENJ:** Represents ENJ staked in a nomination pool. It is issued when you [stake ENJ](/04-enjin-blockchain/02-enjin-relaychain/01-validator-staking.md) and burned when you unstake.

## ENJ Infusion {#enj-infusion}

Infusing ENJ locks Enjin Coin inside each unit of a <GlossaryTerm id="multitoken" /> as its backing value.

- The holder can melt the token at any time to retrieve the infused ENJ.
- Once a token is infused, the same amount of ENJ must be infused into every new unit that is minted.
- The infused amount of a token can be increased. It can never be decreased.

See the [ENJ Infusion guide](/02-guides/01-platform/03-advanced-mechanics/05-enj-infusion.md) for how to infuse tokens through the Enjin Platform.

## Minimum Account Balance (Existential Deposit)

To keep an Enjin Coin Account active on the network, the wallet must hold **at least 0.1 ENJ**. If the balance drops below this threshold, the account may be **automatically deleted** - unless the transfer uses the `keepAlive` flag set to `true`.

:::note
This requirement only applies to Enjin Coin accounts. NFT (<GlossaryTerm id="multitoken" />) holdings are unaffected and remain safe even if the wallet has 0 ENJ.
:::

When `keepAlive` is set to `true`, the transfer will fail if it would reduce the balance below 0.1 ENJ—ensuring the account stays active. If set to `false`, the transfer will go through, but the account may be deleted if the balance falls below the threshold.

Use `keepAlive: true` to **prevent accidental deletion**, especially when transferring most or all of a wallet’s balance.

## Token Account Deposit

A <GlossaryTerm id="storage_deposit" /> of 0.01 ENJ is required for each <GlossaryTerm id="multitoken" /> holder.
This deposit is also known as <GlossaryTerm id="token_account_deposit" />.
Once <GlossaryTerm id="multitoken" />s are destroyed, or 'burned', this deposit is returned to the issuer's account proportionally.
