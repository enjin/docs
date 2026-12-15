---
title: "Using the Platform Dashboard"
slug: "using-the-enjin-platform"
description: "Use the Enjin Platform dashboard to get test funds, create and batch transactions, copy the GraphQL request behind any action, and track transactions."
---

import GlossaryTerm from '@site/src/components/GlossaryTerm';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

The Enjin Platform dashboard at [platform.enjin.io](https://platform.enjin.io/) lets you create and manage collections, tokens and transactions without writing code. Every action in the dashboard is also available through the [Enjin API](/01-getting-started/05-using-enjin-api/05-using-enjin-api.md).

:::info Before you start
You need an Enjin Platform account, an API token and a running Wallet Daemon. The [Quick Start Guide](/01-getting-started/02-quick-start-guide.md) covers all three.
:::

## Choosing a Network {#choosing-a-network}

A single dashboard covers both networks. Use the **network selector in the top-right corner** to switch between **Canary** (testnet) and **Enjin** (mainnet). We recommend starting on Canary while you build and test.

## Get Test Funds (Canary Faucet) {#canary-faucet}

To create or transact on the Canary testnet, your signing wallet needs some cENJ (Canary ENJ) to cover transaction fees and storage deposits. The Enjin Platform has a built-in faucet that drops cENJ directly to the Wallet Daemon's wallet.

**Prerequisites:** A linked Wallet Daemon. If you haven't set one up yet, see [Using the Wallet Daemon](/01-getting-started/06-using-wallet-daemon.md).

**Steps:**

1. In the **network selector** at the top-right corner of the dashboard, switch to **Canary**.
2. A **Faucet icon** appears next to the selector. Click it.
3. The faucet sends **250 cENJ** to your Wallet Daemon's wallet.

![Network selector switched to Canary, with the Faucet icon next to it](/img/getting-started/v3-canary-faucet-icon.png)

That's it — your Wallet Daemon's wallet now has enough cENJ to cover fees and deposits while you build and test on Canary.

:::info Funding a different wallet
The faucet only sends to the Wallet Daemon's wallet. If you need cENJ in a [Managed Wallet](/02-guides/01-platform/02-managing-users/03-using-managed-wallets.md) or an external wallet, drop the faucet funds first, then transfer them from the daemon to your target wallet.
:::

## Creating a Transaction {#creating-a-transaction}

Every action in the dashboard creates a transaction. This example creates a <GlossaryTerm id="collection" />.

In the Platform menu, navigate to "**[Collections](https://platform.enjin.io/collections)**" and click the "**Create Collection**" button.

![Create collection form on Enjin Platform](/img/getting-started/v3-create-collection-form.png)

From here, you can customize your collection's Mint Policy, Royalties, Explicit Royalty Currencies (optional), and Attributes.

### Selecting the signing account

Toward the bottom of the form, the **Transaction Options** section lets you choose which wallet should sign this transaction. By default this is set to the Wallet Daemon's address, but you can paste a [Managed Wallet](/02-guides/01-platform/02-managing-users/03-using-managed-wallets.md) address here to sign with that wallet instead.

![Transaction Options Signing Account field](/img/getting-started/v3-transaction-options-signing-account.png)

Once you're satisfied with the options, click the "**Create**" button at the bottom right to submit the request. You'll see a confirmation modal with the new transaction's UUID:

![Transaction Submitted modal showing the new transaction UUID](/img/getting-started/v3-transaction-submitted-modal.png)

Click **View Transaction** to jump straight to the Transactions page and watch it move from `PENDING` → `BROADCAST` → `FINALIZED` as the daemon signs and the chain finalizes it.

:::info Signing happens automatically
Once a request is created — whether through the dashboard or the API — the Wallet Daemon (or the [Managed Wallet](/02-guides/01-platform/02-managing-users/03-using-managed-wallets.md) you specified in the `Signing Account` field) picks it up, signs it, and broadcasts it to the chain. There is no manual approval step. The transaction will move from `PENDING` → `BROADCAST` → `FINALIZED` as it's processed.
:::

### From the Dashboard to the API: View the GraphQL Request {#view-graphql-request}

Everything the dashboard does is just a GraphQL request under the hood. Any transaction you can build in the UI can show you the exact mutation it would send — so you can prototype an action visually, then lift the request straight into your app integration instead of writing it from scratch.

On any transaction form — whether a guided flow or the transaction builder — click the **dropdown caret (▾)** next to the **Create** (or **+ Add to Batch**) button and choose **View GraphQL Request**.

![The Create Token button with its dropdown open, showing the View GraphQL Request option](/img/getting-started/v3-view-graphql-request-button.png)

The popup gives you everything needed to reproduce the request programmatically:

- **URL** — the GraphQL endpoint the request is sent to (`https://platform.enjin.io/graphql`).
- **Request** — the GraphQL mutation, including its variable definitions.
- **Variables** — the JSON variable values for this specific transaction.

Each block has its own **Copy** button. The **Copy** button's dropdown also offers **Copy as cURL**, and you can **Execute** the request directly from the popup to run it without leaving the page.

:::note
**Copy as cURL** doesn't include your API token — the copied command has a `<YOUR_TOKEN>` placeholder. Replace it with a valid API token generated under **Settings → API Tokens** before running the request.
:::

![The View GraphQL Request popup showing the URL, the mutation, and its variables](/img/getting-started/v3-view-graphql-request-popup.png)

This works for both single and batch transactions. Copy the **Request** and **Variables** to build the same mutation in your own code — see [Using the Enjin API](/01-getting-started/05-using-enjin-api/05-using-enjin-api.md) for how to send it.

## Finding Existing Tokens {#finding-tokens}

The dashboard does not have a top-level **Tokens** page. Tokens are always viewed inside the collection they belong to:

1. In the Platform menu, navigate to "**[Collections](https://platform.enjin.io/collections)**".
2. Click the collection that contains the token you want to manage.
3. The collection page lists every token in the collection. Click the **3 vertical dots** (**⋮**) on a token's row to open its action menu — **Mint**, **Transfer**, **Attributes**, **Burn**, **Freeze / Thaw**, and so on.

![Collection page with the per-token actions menu open](/img/getting-started/v3-collection-tokens-list.png)

## Batching Transactions {#batching-transactions}

The dashboard can group several actions into a single on-chain transaction. Every batchable action form has a **+ Add to Batch** button next to its primary submit button:

![Set Attribute form showing the Set Attribute, + Add to Batch, and Cancel buttons](/img/getting-started/v3-form-add-to-batch.png)

Clicking **+ Add to Batch** queues the action instead of submitting it. Repeat for each action you want to bundle.

When you're ready to submit, open the **Batch Queue** panel from the bottom-right corner of the dashboard. The panel lists every queued action with a **Remove** link, lets you pick a **Signing Account** (defaults to the Wallet Daemon), and submits the whole list as a single `CreateBatchTransaction` when you click **Submit Batch**:

![Batch Queue panel with two queued actions and the Submit Batch button](/img/getting-started/v3-batch-queue.png)

A successful submit produces a single transaction `uuid` on the [Transactions](https://platform.enjin.io/transactions) page — the same shape any other transaction uses, just with multiple actions packed into it.

:::tip Programmatic equivalent
The API equivalent of the Batch Queue is the `CreateBatchTransaction` mutation — it takes a `transactions: [TransactionInput!]!` list where each entry is one of the same discriminator inputs you'd pass to `CreateTransaction`.
:::

## Tracking Transactions {#tracking-transactions}

To check the transaction status, head over to the [Transactions](https://platform.enjin.io/transactions) page. Each row shows the transaction's `UUID`, `Action` (e.g. `MultiTokens.create_collection`), `State`, and `Extrinsic Hash` once it has been broadcast.

![Transactions page showing a finalized create_collection transaction](/img/getting-started/v3-transactions-page.png)

Once the state reaches `FINALIZED`, the transaction has been included on-chain. The events it emitted — for example, the new **collection ID** after a collection-creation transaction — can be read via the flow described in [Working with Events](/05-enjin-platform/03-working-with-events.md).

To read a transaction's status from your own code, see [Checking a Transaction](/01-getting-started/05-using-enjin-api/05-using-enjin-api.md#checking-a-transaction).

:::tip What's Next?
Learn how to [Use the API](/01-getting-started/05-using-enjin-api/05-using-enjin-api.md).

Working with an AI agent? Connect it to the Platform's built-in MCP server — see [Using the Enjin Platform with MCP](/02-guides/01-platform/07-using-the-platform-with-mcp.md).
:::
