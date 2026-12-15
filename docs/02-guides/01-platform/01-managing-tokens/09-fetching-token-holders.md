---
title: "Fetching Token Holders"
slug: "fetching-token-holders"
description: "Fetch the holders of a token or a collection with the Enjin Platform API."
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

This guide shows how to fetch the wallets that hold a specific token, or any token in a collection, with the Enjin Platform API.

Common uses:
- **Reward holders:** Send a token to every wallet that holds a specific item.
- **Gate features:** Check who owns an item before you grant access to content.
- **Analyze distribution:** See how a token's supply is spread across wallets.

:::info What you'll need:
- An [Enjin Platform Account](/01-getting-started/04-using-the-enjin-platform.md) and an API token.
:::

## Fetching the holders of a token

Token holders are read with the `GetToken` query. Select the `holders` field to get every wallet that holds the token, with the amount each wallet holds.

Identify the token with `collectionId` and `tokenId`, or with its canonical `id` (`"<collectionId>-<tokenId>"`).

**Query:**

<Tabs>
  <TabItem value="graphql" label="GraphQL">
```graphql
query FetchTokenHolders {
  GetToken(
    network: ENJIN      # or CANARY for testnet
    chain: MATRIX
    collectionId: 2967  # Specify the collection ID
    tokenId: 8          # Specify the token ID
  ) {
    id
    supply
    holders(limit: 100, page: 1) {
      address
      amount
    }
  }
}
```
  </TabItem>
  <TabItem value="curl" label="cURL">
```
curl --location 'https://platform.enjin.io/graphql' \
-H 'Content-Type: application/json' \
-H 'Authorization: Bearer enjin_api_key' \
-d '{"query":"query FetchTokenHolders($collectionId: BigInt!, $tokenId: BigInt!, $page: Int!) {\r\n  GetToken(network: ENJIN, chain: MATRIX, collectionId: $collectionId, tokenId: $tokenId) {\r\n    id\r\n    supply\r\n    holders(limit: 100, page: $page) {\r\n      address\r\n      amount\r\n    }\r\n  }\r\n}","variables":{"collectionId":2967,"tokenId":8,"page":1}}'
```
  </TabItem>
  <TabItem value="csharp-sdk" label="c# SDK">
```csharp
using System;
using Enjin.Platform.Sdk;

// Create and authenticate the client
using var client = new PlatformClient();
client.Auth("<your-platform-token>");

// Build the GetToken query, selecting the token's holders and their amounts
var query = new QueryQueryBuilder()
    .WithGetToken(
        new TokenQueryBuilder()
            .WithId()
            .WithSupply()
            .WithHolders(
                new TokenHolderQueryBuilder().WithAddress().WithAmount(),
                page: 1,
                limit: 100),
        network: Network.Enjin, // or Network.Canary for testnet
        chain: Chain.Matrix,
        collectionId: 2967,
        tokenId: 8);

// Send the query and print each holder
var response = await client.SendQuery(query);
var holders = response.Result.Data?.GetToken?.Holders;
if (holders != null)
{
    foreach (var holder in holders)
    {
        Console.WriteLine($"{holder.Address}: {holder.Amount}");
    }
}
```
  </TabItem>
  <TabItem value="js" label="Javascript">
```javascript
fetch('https://platform.enjin.io/graphql', {
  method: 'POST',
  headers: {'Content-Type': 'application/json','Authorization': 'Bearer Your_Platform_Token_Here'},
  body: JSON.stringify({
    query: `
      query FetchTokenHolders($collectionId: BigInt!, $tokenId: BigInt!, $page: Int!) {
        GetToken(network: ENJIN, chain: MATRIX, collectionId: $collectionId, tokenId: $tokenId) {
          id
          supply
          holders(limit: 100, page: $page) {
            address
            amount
          }
        }
      }
    `,
    variables: {
      collectionId: 2967, //Specify the collection ID
      tokenId: 8, //Specify the token ID
      page: 1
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
    query FetchTokenHolders($collectionId: BigInt!, $tokenId: BigInt!, $page: Int!) {
      GetToken(network: ENJIN, chain: MATRIX, collectionId: $collectionId, tokenId: $tokenId) {
        id
        supply
        holders(limit: 100, page: $page) {
          address
          amount
        }
      }
    }
  `,
  variables: {
    collectionId: 2967, //Specify the collection ID
    tokenId: 8, //Specify the token ID
    page: 1
  }
}, {
  headers: {'Content-Type': 'application/json','Authorization': 'Bearer Your_Platform_Token_Here'}
})
.then(response => console.log(response.data))
.catch(error => console.error(error));
```
  </TabItem>
  <TabItem value="python" label="Python">
```python
import requests

query = '''
query FetchTokenHolders($collectionId: BigInt!, $tokenId: BigInt!, $page: Int!) {
  GetToken(network: ENJIN, chain: MATRIX, collectionId: $collectionId, tokenId: $tokenId) {
    id
    supply
    holders(limit: 100, page: $page) {
      address
      amount
    }
  }
}
'''

variables = {
  'collectionId': 2967, #Specify the collection ID
  'tokenId': 8, #Specify the token ID
  'page': 1
}

response = requests.post('https://platform.enjin.io/graphql',
  json={'query': query, 'variables': variables},
  headers={'Content-Type': 'application/json', 'Authorization': 'Bearer Your_Platform_Token_Here'}
)
print(response.json())
```
  </TabItem>
</Tabs>

**Response:**

```json
{
  "data": {
    "GetToken": {
      "id": "2967-8",
      "supply": "5",
      "holders": [
        {
          "address": "efQh8FzLm6oH3dmTU3HWqGrtm6Xcuu1WG33N2Ka9fzo5MFFAr",
          "amount": "3"
        },
        {
          "address": "efUVQhs3Q1ih9RKn1ukpb45p2Zomu5jvopsQE6n5LtW52FJH3",
          "amount": "2"
        }
      ]
    }
  }
}
```

`amount` is the number of units of the token that the wallet holds. Like other large numbers in the API, it is returned as a string.

### Paging through holders {#paging-through-holders}

`holders` returns one page of results at a time. It takes two optional arguments:

| Argument | Default | Maximum |
|----------|---------|---------|
| `limit`  | 100     | 100     |
| `page`   | 1       | 500     |

To read every holder, request `page: 1`, then `page: 2`, and continue until a page returns fewer entries than `limit`. A `limit` above the maximum returns a validation error.

:::info Holders in list queries
`holders` is also available on each token returned by `GetTokens`. In list queries the default and maximum `limit` is 10 holders per token. Use `GetToken` to read the full holder list of one token.
:::

## Fetching the holders of a collection

Collection holders are read with the `GetCollection` query. Select the `holders` field to get every wallet that holds at least one token from the collection.

**Query:**

<Tabs>
  <TabItem value="graphql" label="GraphQL">
```graphql
query FetchCollectionHolders {
  GetCollection(
    network: ENJIN  # or CANARY for testnet
    chain: MATRIX
    id: 2967        # Specify the collection ID
  ) {
    id
    holders(limit: 100, page: 1) {
      address
    }
  }
}
```
  </TabItem>
  <TabItem value="curl" label="cURL">
```
curl --location 'https://platform.enjin.io/graphql' \
-H 'Content-Type: application/json' \
-H 'Authorization: Bearer enjin_api_key' \
-d '{"query":"query FetchCollectionHolders($id: BigInt!, $page: Int!) {\r\n  GetCollection(network: ENJIN, chain: MATRIX, id: $id) {\r\n    id\r\n    holders(limit: 100, page: $page) {\r\n      address\r\n    }\r\n  }\r\n}","variables":{"id":2967,"page":1}}'
```
  </TabItem>
  <TabItem value="csharp-sdk" label="c# SDK">
```csharp
using System;
using Enjin.Platform.Sdk;

// Create and authenticate the client
using var client = new PlatformClient();
client.Auth("<your-platform-token>");

// Build the GetCollection query, selecting the collection's holders
var query = new QueryQueryBuilder()
    .WithGetCollection(
        new CollectionQueryBuilder()
            .WithId()
            .WithHolders(
                new CollectionHolderQueryBuilder().WithAddress(),
                page: 1,
                limit: 100),
        network: Network.Enjin, // or Network.Canary for testnet
        chain: Chain.Matrix,
        id: 2967);

// Send the query and print each holder
var response = await client.SendQuery(query);
var holders = response.Result.Data?.GetCollection?.Holders;
if (holders != null)
{
    foreach (var holder in holders)
    {
        Console.WriteLine(holder.Address);
    }
}
```
  </TabItem>
  <TabItem value="js" label="Javascript">
```javascript
fetch('https://platform.enjin.io/graphql', {
  method: 'POST',
  headers: {'Content-Type': 'application/json','Authorization': 'Bearer Your_Platform_Token_Here'},
  body: JSON.stringify({
    query: `
      query FetchCollectionHolders($id: BigInt!, $page: Int!) {
        GetCollection(network: ENJIN, chain: MATRIX, id: $id) {
          id
          holders(limit: 100, page: $page) {
            address
          }
        }
      }
    `,
    variables: {
      id: 2967, //Specify the collection ID
      page: 1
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
    query FetchCollectionHolders($id: BigInt!, $page: Int!) {
      GetCollection(network: ENJIN, chain: MATRIX, id: $id) {
        id
        holders(limit: 100, page: $page) {
          address
        }
      }
    }
  `,
  variables: {
    id: 2967, //Specify the collection ID
    page: 1
  }
}, {
  headers: {'Content-Type': 'application/json','Authorization': 'Bearer Your_Platform_Token_Here'}
})
.then(response => console.log(response.data))
.catch(error => console.error(error));
```
  </TabItem>
  <TabItem value="python" label="Python">
```python
import requests

query = '''
query FetchCollectionHolders($id: BigInt!, $page: Int!) {
  GetCollection(network: ENJIN, chain: MATRIX, id: $id) {
    id
    holders(limit: 100, page: $page) {
      address
    }
  }
}
'''

variables = {
  'id': 2967, #Specify the collection ID
  'page': 1
}

response = requests.post('https://platform.enjin.io/graphql',
  json={'query': query, 'variables': variables},
  headers={'Content-Type': 'application/json', 'Authorization': 'Bearer Your_Platform_Token_Here'}
)
print(response.json())
```
  </TabItem>
</Tabs>

**Response:**

```json
{
  "data": {
    "GetCollection": {
      "id": "2967",
      "holders": [
        {
          "address": "efQh8FzLm6oH3dmTU3HWqGrtm6Xcuu1WG33N2Ka9fzo5MFFAr"
        },
        {
          "address": "efUVQhs3Q1ih9RKn1ukpb45p2Zomu5jvopsQE6n5LtW52FJH3"
        }
      ]
    }
  }
}
```

Collection holders are paged the same way as token holders: up to 100 per page in `GetCollection`, and up to 10 per collection in `GetCollections`.

### Checking what a holder owns in the collection

The collection holder list returns addresses only. To see which tokens a holder owns in the collection, and how many of each, query that wallet with `GetAccount` and filter its `tokens` by `collectionId`:

```graphql
query FetchHolderTokens {
  GetAccount(
    network: ENJIN
    chain: MATRIX
    address: "efQh8FzLm6oH3dmTU3HWqGrtm6Xcuu1WG33N2Ka9fzo5MFFAr"
  ) {
    tokens(collectionId: 2967) {
      balance
      token {
        id
        tokenId
      }
    }
  }
}
```

See [Reading User Wallets](/02-guides/01-platform/02-managing-users/02-reading-user-wallets.md) for more on `GetAccount`.

:::tip What's next?
- Send a token to each holder with a [batch transfer](/02-guides/01-platform/01-managing-tokens/05-transferring-tokens.md).
- See every field on [`GetToken`](/03-api-reference/01-queries/03-tokens-queries.md) and [`GetCollection`](/03-api-reference/01-queries/02-collections-queries.md) in the API Reference.
:::
