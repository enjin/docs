---
title: "Using the Enjin API"
slug: "../using-the-enjin-api"
description: "Explore the Enjin API and learn how to easily interact with the Enjin blockchain, mint tokens, and manage digital assets programmatically."
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import GlossaryTerm from '@site/src/components/GlossaryTerm';

## Introduction to the Enjin API

The Enjin API is a set of programmatic interfaces that allow developers to interact with the Enjin Platform from their own applications. Built using <GlossaryTerm id="graphql" />, it enables clients to request exactly the data they need in a flexible and efficient way. Unlike traditional RESTful APIs, which require multiple endpoints for different data requirements, GraphQL enables more efficient data retrieval through a single endpoint. This flexibility reduces the number of network requests and optimizes performance, making it particularly advantageous for applications that require efficient data handling, such as blockchain and NFT platforms.

:::info What you'll need:
- Some [Enjin Coin](/06-enjin-products/02-enjin-coin.md) to pay for <GlossaryTerm id="transaction_fees" />.
- You can obtain cENJ (Canary ENJ) for testing from the [built-in Canary faucet](/01-getting-started/04-using-the-enjin-platform.md#canary-faucet) in the Platform UI.
- An [Enjin Platform Account](/01-getting-started/04-using-the-enjin-platform.md).
:::

:::tip New to GraphQL?
If you're more familiar with REST APIs, it's important to understand that our API uses GraphQL - a flexible and powerful query language for APIs. GraphQL works quite differently from REST, and knowing how to structure your queries and handle responses is essential for successful integration.\
We recommend reviewing our [How to Use GraphQL guide](/01-getting-started/05-using-enjin-api/01-how-to-use-graphql.md) to get started quickly and effectively.
:::

:::tip Don't write mutations from scratch
Anything you can do in the Platform dashboard can reveal its exact GraphQL request. Build the action in the UI, then use **View GraphQL Request** to copy the mutation and variables straight into your app. See [From the Dashboard to the API](/01-getting-started/04-using-the-enjin-platform.md#view-graphql-request).
:::

## Authentication

API tokens are used to authenticate your application's requests to the Enjin Platform. They serve a dual purpose:

- They grant your application access to authenticated operations (mutations).
- They allow the Wallet Daemon to fetch and sign transactions on your behalf.

To make authenticated calls to the Enjin Platform:

1. Log in to the [Enjin Platform Cloud](https://platform.enjin.io/).
2. Open your [account settings](https://platform.enjin.io/settings) and create an API token if you haven't already.
3. Include the token in the `Authorization` header of your HTTP requests, prefixed with `Bearer`:

```
Authorization: Bearer <YOUR_API_TOKEN>
```

4. _(Optional)_ To automate signing of transactions you create through the API, configure a Wallet Daemon with your API token.
   For more details head over to [Using the Wallet Daemon](/01-getting-started/06-using-wallet-daemon.md).

## Endpoint & Queries

Every data transfer strictly adheres to the HTTP/1.1 standard, with HTTPS encryption mandatory for all endpoints to ensure secure communication.

The Enjin API uses GraphQL, meaning you'll be sending POST HTTP requests to a single endpoint with your GraphQL queries and mutations. This allows you to interact with the Enjin blockchain in a flexible and efficient manner.

:::tip SDKs for Streamlined Development
For developers looking for a more integrated experience, Enjin also provides official **Software Development Kits (SDKs)** for various programming languages. These SDKs wrap the underlying GraphQL API, offering convenient methods and abstractions to streamline development. You can find more information and links to the available SDKs on our [Software Development Kits (SDKs) page](/02-guides/01-platform/04-software-development-kit/04-software-development-kit.md).
:::

### GraphQL Endpoint

The Enjin Platform serves all queries and mutations from a **single GraphQL endpoint**:

:::note GraphQL Endpoint
`https://platform.enjin.io/graphql`
:::

A single endpoint covers Core operations (collections, tokens, transfers, attributes), Marketplace, Fuel Tanks, and Nomination Pools.

### Selecting a Network and Chain

The Enjin Platform is chain-agnostic — the network and chain you want to operate on are passed as **arguments** on each query or mutation rather than being baked into the endpoint URL.

Most operations accept two enum arguments:

| Argument  | Values             | Description |
|-----------|--------------------|-------------|
| `network` | `ENJIN`, `CANARY`  | The network to target. `ENJIN` is mainnet, `CANARY` is the testnet. |
| `chain`   | `MATRIX`, `RELAY`  | Which chain on the selected network. `MATRIX` is the Matrixchain (where collections, tokens, and the marketplace live). `RELAY` is the Relaychain. |

Both default to `ENJIN` / `MATRIX` (mainnet Matrixchain) when omitted.

```graphql
query GetEnjinMatrixBalance {
  GetAccount(
    network: ENJIN
    chain: MATRIX
    address: "efQh8FzLm6oH3dmTU3HWqGrtm6Xcuu1WG33N2Ka9fzo5MFFAr"
  ) {
    balance
  }
}
```

To run the same query on the Canary testnet, change `network: ENJIN` to `network: CANARY`.

### Example Request

Here is an example of an HTTP cURL request to fetch an account's balance from the Canary Matrixchain, with an API token provided:

```bash
curl --location --request POST 'https://platform.enjin.io/graphql' \
-H 'Content-Type: application/json' \
-H 'Authorization: Bearer <YOUR_API_TOKEN>' \
-d '{"query":"query { GetAccount(network: CANARY, chain: MATRIX, address: \"efQh8FzLm6oH3dmTU3HWqGrtm6Xcuu1WG33N2Ka9fzo5MFFAr\") { balance } }"}'
```

## Creating a Transaction {#creating-a-transaction}

Every on-chain action runs through a single `CreateTransaction` mutation. The specific action is selected by which field is set on the `transaction` argument — here, `createCollection`.

This example creates a collection. The collection's ID can be read from the transaction's events once the transaction is finalized.

:::tip Test your requests in the GraphiQL Playground
[Open the Enjin Platform GraphiQL Playground](https://platform.enjin.io/graphiql)
:::

<Tabs>
  <TabItem value="graphql" label="GraphQL">
```graphql
mutation CreateCollection {
  CreateTransaction(
    network: CANARY  # or ENJIN for mainnet
    chain: MATRIX
    transaction: {
      createCollection: {
        forceCollapsingSupply: false # Set to true to enforce collapsing supply mint policy
      }
    }
  ) {
    uuid
    action
    state
  }
}
```
  </TabItem>
  <TabItem value="curl" label="cURL">
```bash
curl --location 'https://platform.enjin.io/graphql' \
-H 'Content-Type: application/json' \
-H 'Authorization: Bearer <YOUR_API_TOKEN>' \
-d '{"query":"mutation { CreateTransaction(network: CANARY, chain: MATRIX, transaction: { createCollection: { forceCollapsingSupply: false } }) { uuid action state } }"}'
```
  </TabItem>
  <TabItem value="js" label="Javascript">
```javascript
fetch('https://platform.enjin.io/graphql', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer <YOUR_API_TOKEN>'
  },
  body: JSON.stringify({
    query: `
      mutation CreateCollection($forceCollapsingSupply: Boolean) {
        CreateTransaction(
          network: CANARY
          chain: MATRIX
          transaction: {
            createCollection: { forceCollapsingSupply: $forceCollapsingSupply }
          }
        ) {
          uuid
          action
          state
        }
      }
    `,
    variables: {
      forceCollapsingSupply: false
    }
  }),
})
.then(response => response.json())
.then(data => console.log(data));
```
  </TabItem>
  <TabItem value="nodejs" label="Node.js">
```javascript
const axios = require('axios');

axios.post('https://platform.enjin.io/graphql', {
  query: `
    mutation CreateCollection($forceCollapsingSupply: Boolean) {
      CreateTransaction(
        network: CANARY
        chain: MATRIX
        transaction: {
          createCollection: { forceCollapsingSupply: $forceCollapsingSupply }
        }
      ) {
        uuid
        action
        state
      }
    }
  `,
  variables: {
    forceCollapsingSupply: false
  }
}, {
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer <YOUR_API_TOKEN>'
  }
})
.then(response => console.log(response.data))
.catch(error => console.error(error));
```
  </TabItem>
  <TabItem value="python" label="Python">
```python
import requests

query = '''
mutation CreateCollection($forceCollapsingSupply: Boolean) {
  CreateTransaction(
    network: CANARY
    chain: MATRIX
    transaction: {
      createCollection: { forceCollapsingSupply: $forceCollapsingSupply }
    }
  ) {
    uuid
    action
    state
  }
}
'''

variables = {'forceCollapsingSupply': False}

response = requests.post(
    'https://platform.enjin.io/graphql',
    json={'query': query, 'variables': variables},
    headers={
        'Content-Type': 'application/json',
        'Authorization': 'Bearer <YOUR_API_TOKEN>'
    }
)
print(response.json())
```
  </TabItem>
</Tabs>

The response includes a `uuid` you can use to query the transaction's status as it moves through the daemon-signing → broadcast → finalization lifecycle.

The [Wallet Daemon](/01-getting-started/06-using-wallet-daemon.md) signs and broadcasts the transaction automatically. Its state moves from `PENDING` to `BROADCAST` to `FINALIZED`.

## Checking a Transaction {#checking-a-transaction}

To receive transaction information programmatically, use the `GetTransaction` query. Pass the `uuid` returned by `CreateTransaction` and request whichever fields you need — `state`, `action`, the `extrinsic` object (hash, on-chain outcome, emitted events), and so on.

**Query:**

<Tabs>
  <TabItem value="graphql" label="GraphQL">
```graphql
query GetTransactionStatus($uuid: String!) {
  GetTransaction(
    network: CANARY
    chain: MATRIX
    uuid: $uuid
  ) {
    uuid
    action
    state
    extrinsic {
      hash
    }
    createdAt
    updatedAt
  }
}
```

**Variables:**

```json
{
  "uuid": "12f22f91-82df-4b60-a90c-bf72b508a17c"
}
```
  </TabItem>
  <TabItem value="curl" label="cURL">
```bash
curl --location 'https://platform.enjin.io/graphql' \
-H 'Content-Type: application/json' \
-H 'Authorization: Bearer <YOUR_API_TOKEN>' \
-d '{"query":"query { GetTransaction(network: CANARY, chain: MATRIX, uuid: \"12f22f91-82df-4b60-a90c-bf72b508a17c\") { uuid action state extrinsic { hash } } }"}'
```
  </TabItem>
  <TabItem value="js" label="Javascript">
```javascript
fetch('https://platform.enjin.io/graphql', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer <YOUR_API_TOKEN>'
  },
  body: JSON.stringify({
    query: `
      query GetTransactionStatus($uuid: String!) {
        GetTransaction(network: CANARY, chain: MATRIX, uuid: $uuid) {
          uuid
          action
          state
          extrinsic {
            hash
          }
        }
      }
    `,
    variables: { uuid: '12f22f91-82df-4b60-a90c-bf72b508a17c' }
  }),
})
.then(response => response.json())
.then(data => console.log(data));
```
  </TabItem>
  <TabItem value="nodejs" label="Node.js">
```javascript
const axios = require('axios');

axios.post('https://platform.enjin.io/graphql', {
  query: `
    query GetTransactionStatus($uuid: String!) {
      GetTransaction(network: CANARY, chain: MATRIX, uuid: $uuid) {
        uuid
        action
        state
        extrinsic {
          hash
        }
      }
    }
  `,
  variables: { uuid: '12f22f91-82df-4b60-a90c-bf72b508a17c' }
}, {
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer <YOUR_API_TOKEN>'
  }
})
.then(response => console.log(response.data))
.catch(error => console.error(error));
```
  </TabItem>
  <TabItem value="python" label="Python">
```python
import requests

query = '''
query GetTransactionStatus($uuid: String!) {
  GetTransaction(network: CANARY, chain: MATRIX, uuid: $uuid) {
    uuid
    action
    state
    extrinsic {
      hash
    }
  }
}
'''

variables = {'uuid': '12f22f91-82df-4b60-a90c-bf72b508a17c'}

response = requests.post(
    'https://platform.enjin.io/graphql',
    json={'query': query, 'variables': variables},
    headers={
        'Content-Type': 'application/json',
        'Authorization': 'Bearer <YOUR_API_TOKEN>'
    }
)
print(response.json())
```
  </TabItem>
</Tabs>

**Response:**

```json
{
  "data": {
    "GetTransaction": {
      "uuid": "12f22f91-82df-4b60-a90c-bf72b508a17c",
      "action": "MultiTokens.create_collection",
      "state": "FINALIZED",
      "extrinsic": {
        "hash": "0xd43b83...014b1365"
      },
      "createdAt": "2026-05-07T16:36:33Z",
      "updatedAt": "2026-05-07T16:36:51Z"
    }
  }
}
```

A `state` of `FINALIZED` means the transaction has been included in a finalized block. To list multiple transactions instead of fetching one by UUID, use the cursor-paginated `GetTransactions` query — see [Pagination](/01-getting-started/05-using-enjin-api/01-how-to-use-graphql.md#pagination) for the response shape.

You can also receive real-time, push-based notifications over WebSocket instead of polling — see [WebSocket Events](/03-api-reference/03-websocket-events.md).

For on-chain notifications such as transfers, [Event Inbox](/05-enjin-platform/03-working-with-events.md#event-inbox) lets you poll when convenient or recover notifications missed during a WebSocket outage. Process and acknowledge pending deliveries within the 14-day retention window.

:::info Note
For the full list of platform states, check the [Enjin API → Important Arguments](/03-api-reference/04-important-arguments.md#state) page.
:::

## API Reference

For a comprehensive guide on exploring and utilizing GraphQL queries and mutations in the Enjin API, please refer to our [API Reference](/03-api-reference/03-api-reference.md).

***

:::tip What's next?
- New to GraphQL? Learn how to structure queries and mutations in our [How to Use GraphQL guide](/01-getting-started/05-using-enjin-api/01-how-to-use-graphql.md).
- To automate signing requests, continue to the [Using the Wallet Daemon](/01-getting-started/06-using-wallet-daemon.md) page.
- Or, If you're ready to start building... [Create a Collection](/02-guides/01-platform/01-managing-tokens/01-creating-collections.md).
:::
