---
title: "Brand Collab NFTs"
slug: "brand-collab-nfts"
description: "Read brand and multiverse NFTs from a player's wallet and give them a use in your game."
---

import GlossaryTerm from '@site/src/components/GlossaryTerm';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

:::info Credit
Co-authored by [SamTheBay](https://twitter.com/SamTheBay), founder of [Etherscape](https://www.etherscape.io/).
:::

Brand and multiverse items are NFTs that work across more than one game. Because every NFT is recorded on a public ledger, your game can recognize an item a player owns even if it was created by someone else.

When a player with one of these items enters your game, you read their wallet, recognize the item and give it a use in your game. This guide shows how to read those items and how to handle their metadata.

For the Enjin Multiverse collection and how to join it, see [The Multiverse](/02-guides/01-platform/03-advanced-mechanics/06-the-multiverse.md).

## Reading Items from a Player's Wallet {#development}

Reading the tokens a player holds is done with the `GetAccount` query — see [Reading User Wallets](/02-guides/01-platform/02-managing-users/02-reading-user-wallets.md) for the canonical query shape and response structure.

Each entry in the returned `tokens` list carries the `balance` the wallet holds and the `token`, with its `collection.id` and `tokenId`, so identifying brand or multiverse items the player owns is a matter of matching those values against the IDs your game cares about.

<Tabs>
  <TabItem value="graphql" label="GraphQL">
```graphql
query ScanForBrandItems {
  GetAccount(
    network: ENJIN  # or CANARY for testnet
    chain: MATRIX
    address: "efUVQhs3Q1ih9RKn1ukpb45p2Zomu5jvopsQE6n5LtW52FJH3"
  ) {
    tokens {
      balance
      token {
        id          # canonical "<collectionId>-<tokenId>"
        tokenId
        collection { id }
        attributes { key value }
      }
    }
  }
}
```
  </TabItem>
  <TabItem value="curl" label="cURL">
```
curl --location 'https://platform.enjin.io/graphql' \
-H 'Content-Type: application/json' \
-H 'Authorization: Bearer YOUR_API_TOKEN' \
-d '{"query":"query ScanForBrandItems($address: String!) {\r\n  GetAccount(network: ENJIN, chain: MATRIX, address: $address) {\r\n    tokens {\r\n      balance\r\n      token {\r\n        id\r\n        tokenId\r\n        collection { id }\r\n        attributes { key value }\r\n      }\r\n    }\r\n  }\r\n}","variables":{"address":"efUVQhs3Q1ih9RKn1ukpb45p2Zomu5jvopsQE6n5LtW52FJH3"}}'
```
  </TabItem>
</Tabs>

The response includes every token the wallet currently holds. Filter it client-side by `collection.id` (and optionally `tokenId`) to pick out the brand-collab items your game integrates:

```json
{
  "data": {
    "GetAccount": {
      "tokens": [
        {
          "balance": "1",
          "token": {
            "id": "2100-1",
            "tokenId": "1",
            "collection": { "id": "2100" },
            "attributes": [
              {
                "key": "uri",
                "value": "https://etherscapegame.com/crypto/ImperialSovereign.json"
              }
            ]
          }
        }
      ]
    }
  }
}
```

To read the external metadata, fetch the URL listed under the token's `uri` attribute.

## Best Practices

:::tip Tips

- A token appears in a wallet's `tokens` list only while the wallet holds a balance of it, so the list always reflects current holdings — no need to filter out burned tokens.
- If you plan to utilize metadata from on-chain or external sources, also read the token's `attributes`. Typically you'll find a `uri` attribute that points to the external location of this metadata.
- When accessing external metadata or media, make the calls asynchronously and consider storing them in a local cache for faster retrieval.
:::

### Syncing Tokens

To implement any token in game you'll need to know which token IDs the player holds. `GetAccount.tokens` returns every token across every collection the wallet holds in a single response — filter the list client-side down to the collection IDs your game cares about (for example, the main collection associated with your game plus any brand-collab collections you integrate).

### Syncing Metadata

When implementing multiverse items you will want to think about how you will represent them in game. This generally means that you are going to want to provide metadata and media for them. Below are a few options for your consideration.

1. Static Metadata
   If you already know exactly what you want the token to do in your game and it won’t change then you can essentially hard code it. In this case, there is no need to read the metadata from the chain or from an external source. If the group and id match your intention then you can give it the in game visuals and utility that you want.
2. External Sources
   The most common practice is to store metadata off-chain at an external url. This is especially true for any media content such as images, videos, 3d models and audio. If you want to leverage this metadata then you will need to make calls to the URI that hosts it in order to download it. When doing that, you will want to consider the following…
   1. Make sure the calls are asynchronous. The external calls will take time and you don’t want them to impact your games frame rate.
   2. You probably want to cache any media locally on the drive. The URI you are downloading from could be slow, unreliable or throttle you. As a result, you will want to avoid reading it more often than necessary.

:::tip Metadata Management
Note that if you’re adopting another game’s token, you may not want to use all the metadata that is provided. For example, if you are making a 2D game you might want to create your own sprite to represent it instead of using a stylistic image that doesn’t suit your game. For example, this is how the ForgeHammer is represented in Etherscape - a 2D pixel-art game.
<p align="center">
  <img src={require('/img/guides/advanced-mechanics/adjust-art-style.png').default} width="400" alt="Adjust the item's art style to fit your game" />
</p>
:::

### ERC-1155 Grouped NFTs

There are many tokens that have been migrated from the ERC-1155 version of Enjin. In ERC-1155 there is a concept called "Grouped NFTs" where a set of NFT tokens share the same metadata.

A popular example of this would be "Oindrasdain" from "The Multiverse" collection. There are many copies of Oindrasdain and they have token ids that look like the following…

`107002853660685728488179487227240257220`

If you convert this token id into hex, you will be able to see its 128 bit representation like the following…

`508000000000002700000000000016C4`

This can then be broken into two 64 bit parts (or 16 hex string characters) like the following…

Group ID: `5080000000000027`

Group Index: `00000000000016C4`

All tokens in the collection that share the same group id are intended to be of the same token type and thus should get the same utility. This is similar to how <GlossaryTerm id="multi_unit_token" />s work.

:::tip Token Groups
For projects starting fresh, the recommended way to group tokens that share metadata or utility is the on-chain **Token Groups** feature, not packing a group ID into the token ID. Many migrated collections (including The Multiverse) have also been organized into on-chain Token Groups, so you can read group membership through the API instead of decoding the 128-bit layout. See [Token Groups mutations](/03-api-reference/02-mutations/07-token-groups-mutations.md) and [Token Groups queries](/03-api-reference/01-queries/07-token-groups-queries.md).
:::
