---
title: "Run a Relaychain Node"
slug: "run-relaychain-node"
description: "Run an Enjin Relaychain node with Docker, connect to it, and turn on archive mode."
---

A Relaychain node gives you your own endpoint for ENJ staking and nomination pools. It is also the first step towards [running a validator](/02-guides/02-blockchain/02-running-nodes/02-operating-relaychain-validator/01-running-a-validator.md).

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
  relaychain:
    container_name: relaychain
    image: enjin/relaychain:<version>
    ports:
      - 9944:9944
      - 9615:9615
      - 30333:30333
      - 30334:30334
    volumes:
      - /data:/chainstate
    command: [
      "--name=enjin-relay-docker",
      "--rpc-external",
      "--rpc-cors=all",
      "--chain=enjin",
      "--base-path=/chainstate"
    ]
```

Replace `<version>` with the newest version on [Docker Hub](https://hub.docker.com/r/enjin/relaychain/tags), skipping test versions (`-rc`).

:::warning Don't use the `latest` tag
Releases are published under their version number only, so `latest` points to an old version.
:::

Start the node, then follow its logs to watch it sync:

```bash
docker compose up -d
docker logs -f relaychain --since 1m
```

For the Canary testnet, use `--chain=canary`.

## Connect to Your Node

- WebSocket: `ws://localhost:9944`
- HTTP: `http://localhost:9944`

:::info
This setup accepts RPC requests from any machine that can reach port 9944. If only this server uses the node, change the port line to `127.0.0.1:9944:9944`.
:::

## Archive Node

To keep the state of every past block, add `--pruning=archive` to the `command` list:

```yaml
    command: [
      "--name=enjin-relay-docker",
      "--pruning=archive",
      ...
    ]
```

Set this before the first start. An existing node has already discarded old state, so it must sync again from the start.

## Next Steps

- [Upgrade a node](/02-guides/02-blockchain/02-running-nodes/01-enjin-blockchain-nodes/04-upgrade-a-node.md) when a new version is released.
- [Set up a validator](/02-guides/02-blockchain/02-running-nodes/02-operating-relaychain-validator/01-running-a-validator.md) once the node has synced.
