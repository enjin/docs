---
title: "Upgrade a Node"
slug: "upgrade-a-node"
description: "Keep an Enjin Relaychain or Enjin Matrixchain node on the newest version."
---

Keep your node on the newest version. After a network upgrade, a node that is too old can't import new blocks and stops syncing.

## Find Out About New Versions

- Subscribe to the node operators mailing list: [mailing-list-node-operators@enjin.io](https://groups.google.com/a/enjin.io/g/mailing-list-node-operators).
- Or check the version tags on Docker Hub: [enjin/relaychain](https://hub.docker.com/r/enjin/relaychain/tags) and [enjin/matrixchain](https://hub.docker.com/r/enjin/matrixchain/tags). Versions with `-rc` in the name are for testing.

## Upgrade

1. Open your `docker-compose.yml` and change the version on the `image` line:

   ```yaml
   services:
     relaychain:
       image: enjin/relaychain:<new version>
   ```

2. In the same directory, download the new image and restart the node:

   ```bash
   docker compose pull
   docker compose up -d
   ```

3. Check the logs to confirm that the node starts and keeps importing blocks. Use `matrixchain` as the name for a Matrixchain node:

   ```bash
   docker logs -f relaychain --since 1m
   ```

The node updates its own database if the new version needs it.

:::warning You may not be able to go back
After a database update, an older version can't read the data and the node has to sync again from the start. After a network upgrade, versions older than the required minimum can't import new blocks.
:::
