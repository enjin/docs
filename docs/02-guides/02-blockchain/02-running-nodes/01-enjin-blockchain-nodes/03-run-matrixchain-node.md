---
title: "Run a Matrixchain Node"
slug: "run-matrixchain-node"
description: "Run an Enjin Matrixchain node with Docker, connect to it, and turn on archive mode."
---

A Matrixchain node gives you your own endpoint for NFTs, tokens, fuel tanks and the marketplace. It runs a Relaychain node inside the same container, because Enjin Matrixchain gets its security from Enjin Relaychain.

Check the [node requirements](/02-guides/02-blockchain/02-running-nodes/01-enjin-blockchain-nodes/01-running-a-node.md) first.

## Create a Data Directory

The node runs as user ID 1001 inside the container, so that user must own the directory:

```bash
sudo mkdir /data
sudo chown -R 1001:1001 /data
```

## Start the Node {#docker}

Create a `docker-compose.yml` file:

```yaml
services:
  matrixchain:
    container_name: matrixchain
    image: enjin/matrixchain:<version>
    ports:
      - 9944:9944
      - 9615:9615
      - 30333:30333
      - 30334:30334
    volumes:
      - /data:/chainstate
    command: [
      "--name=enjin-matrix-docker",
      "--rpc-external",
      "--rpc-cors=all",
      "--chain=mainnet",
      "--base-path=/chainstate",
      "--",
      "--name=enjin-matrix-docker",
      "--port=30334",
      "--chain=enjin",
      "--base-path=/chainstate"
    ]
```

Options before `"--"` apply to the Matrixchain node. Options after it apply to the Relaychain node inside it.

Replace `<version>` with the newest version on [Docker Hub](https://hub.docker.com/r/enjin/matrixchain/tags), skipping test versions (`-rc`).

:::warning Don't use the `latest` tag
Releases are published under their version number only, so `latest` points to an old version.
:::

Start the node, then follow its logs to watch it sync:

```bash
docker compose up -d
docker logs -f matrixchain --since 1m
```

For the Canary testnet, use `--chain=canary` both before and after `"--"`.

## Connect to Your Node

- WebSocket: `ws://localhost:9944`
- HTTP: `http://localhost:9944`

:::info
This setup accepts RPC requests from any machine that can reach port 9944. If only this server uses the node, change the port line to `127.0.0.1:9944:9944`.
:::

## Archive Node

To keep the state of every past block, add `--pruning=archive` to the `command` list, before `"--"`:

```yaml
    command: [
      "--name=enjin-matrix-docker",
      "--pruning=archive",
      ...
      "--",
      ...
    ]
```

Set this before the first start. An existing node has already discarded old state, so it must sync again from the start.

## Next Steps

[Upgrade a node](/02-guides/02-blockchain/02-running-nodes/01-enjin-blockchain-nodes/04-upgrade-a-node.md) when a new version is released.
