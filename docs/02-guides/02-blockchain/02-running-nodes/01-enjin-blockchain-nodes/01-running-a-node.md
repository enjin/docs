---
title: "Node Requirements"
slug: "running-a-node"
description: "Hardware, ports and setup you need before running an Enjin Relaychain or Enjin Matrixchain node."
---

These requirements apply to both Relaychain and Matrixchain nodes. Validators need faster hardware, listed under [Reference Hardware](/02-guides/02-blockchain/02-running-nodes/02-operating-relaychain-validator/01-running-a-validator.md#reference-hardware).

## Software

The node guides use [Docker](https://docs.docker.com/engine/install/) with the Compose plugin.

## Hardware

| Component  | Recommended           |
| :--------- | :-------------------- |
| OS         | Ubuntu 20.04 or newer |
| CPU        | 4 cores               |
| RAM        | 16 GB                 |
| Disk space | 256 GB SSD            |

:::tip
Plan for 512 GB or more if you run an archive node. A Matrixchain node also runs a Relaychain node inside it, so it stores data for both chains.
:::

## Ports {#ports}

These are the default ports:

| Description     | Ingress Port         | Egress Port               |
| :-------------- | :------------------- | :------------------------ |
| P2P             | **TCP** 30333, 30334 | **TCP** 443, 30333, 30334 |
| RPC (HTTP & WS) | **TCP** 9944         | -                         |
| Prometheus      | **TCP** 9615         | -                         |

Port 30334 is used by the Relaychain node inside a Matrixchain node.

Open these ports depending on the type of node:

| Description     | RPC / Archive | Validator    |
| :-------------- | :------------ | :----------- |
| P2P             | **required**  | **required** |
| RPC (HTTP & WS) | ✅             | ❌            |
| Prometheus      | ✅             | ✅            |

## Advanced

### Node Key

Each node has a key that identifies it to its peers. The node creates one in its data directory on first start, so most operators can skip this step.

To create the key yourself, for example to know the node's peer ID in advance:

```bash
docker run --rm -v /data:/chainstate enjin/relaychain:<version> \
  key generate-node-key --file=/chainstate/node.key
```

The command prints the peer ID. Then add `--node-key-file=/chainstate/node.key` to the node's `command` list. The same key file works for a Matrixchain node.

### Purging the Chain

Purging deletes the node's copy of the chain, so it syncs again from the start.

:::danger
This deletes the node's chain data. Stop the node with `docker compose down` first.
:::

For a Relaychain node:

```bash
docker compose run --rm relaychain purge-chain --chain=enjin --base-path=/chainstate
```

For a Matrixchain node:

```bash
docker compose run --rm matrixchain purge-chain --parachain --chain=mainnet --base-path=/chainstate
```
