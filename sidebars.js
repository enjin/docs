// @ts-check

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * One sidebar for the whole site, split into five sections. The navbar tabs
 * link to the first page of each section. Sections start closed, and the one
 * holding the current page opens. The icon for each section is set by its
 * className in src/css/custom.css. The sidebar is defined by hand, so
 * a new page shows up in the navigation only after it is added to the right
 * group below. Page URLs come from the file path and slug, not from this file.
 *
 * @type {import('@docusaurus/plugin-content-docs').SidebarsConfig}
 */
const sidebars = {
  docs: [
    {
      type: 'category',
      label: 'Start Here',
      className: 'sidebar-section sidebar-section--start',
      items: [
        'getting-started/introduction',
        {
          type: 'category',
          label: 'Enjin Products',
          items: [
            'enjin-products/enjin-coin',
            'enjin-products/enjin-wallet',
            'enjin-products/nftio-marketplace',
            'enjin-products/beam',
          ],
        },
        'getting-started/quick-start-guide',
      ],
    },
    {
      type: 'category',
      label: 'Build',
      className: 'sidebar-section sidebar-section--build',
      items: [
        'enjin-platform/enjin-platform',
        {
          type: 'category',
          label: 'Set Up',
          items: [
            'getting-started/using-the-enjin-platform',
            'getting-started/using-wallet-daemon',
            'getting-started/using-enjin-api/using-enjin-api',
            'getting-started/using-enjin-api/how-to-use-graphql',
          ],
        },
        {
          type: 'category',
          label: 'Create Assets',
          items: [
            'guides/platform/managing-tokens/creating-collections',
            'guides/platform/managing-tokens/creating-tokens/creating-tokens',
            'guides/platform/managing-tokens/creating-tokens/creating-a-currency-token',
            'guides/platform/advanced-mechanics/tokenid-structure',
            'guides/platform/managing-tokens/minting-a-token',
            'guides/platform/advanced-mechanics/enj-infusion',
          ],
        },
        {
          type: 'category',
          label: 'Metadata',
          items: [
            'guides/platform/managing-tokens/adding-metadata',
            'guides/platform/advanced-mechanics/metadata-standard/metadata-standard',
            'guides/platform/advanced-mechanics/metadata-standard/metadata-example',
            'guides/platform/advanced-mechanics/metadata-standard/dynamic-metadata',
          ],
        },
        {
          type: 'category',
          label: 'Manage Assets',
          items: [
            'guides/platform/managing-tokens/transferring-tokens',
            'guides/platform/managing-tokens/freezing-thawing',
            'guides/platform/managing-tokens/burning-destroying-tokens',
            'guides/platform/managing-tokens/transfer-accept-collection',
            'guides/platform/managing-tokens/fetching-token-holders',
          ],
        },
        {
          type: 'category',
          label: 'Connect Players',
          items: [
            'guides/platform/managing-users/sending-wallet-requests',
            'guides/platform/managing-users/using-managed-wallets',
            'guides/platform/managing-users/reading-user-wallets',
          ],
        },
        {
          type: 'category',
          label: 'Fees & Permissions',
          items: [
            'guides/platform/managing-users/using-fuel-tanks',
            'guides/platform/managing-users/using-proxies',
          ],
        },
        {
          type: 'category',
          label: 'Transactions & Data',
          items: [
            'guides/platform/advanced-mechanics/batching-transactions',
            'enjin-platform/working-with-events',
            'enjin-platform/chain-state',
          ],
        },
        {
          type: 'category',
          label: 'Design Patterns',
          items: [
            'guides/platform/advanced-mechanics/hot-cold-inventories',
            'guides/platform/advanced-mechanics/the-multiverse',
            'guides/platform/advanced-mechanics/brand-collab-nfts',
          ],
        },
        {
          type: 'category',
          label: 'SDKs & Tools',
          items: [
            {
              type: 'category',
              label: 'Software Development Kits (SDKs)',
              link: {
                type: 'doc',
                id: 'guides/platform/software-development-kit/software-development-kit',
              },
              items: [
                'guides/platform/software-development-kit/getting-started',
                'guides/platform/software-development-kit/graphql-requests',
              ],
            },
            'guides/platform/using-the-platform-with-mcp',
            'guides/platform/enjin-discord-bot',
          ],
        },
        {
          type: 'category',
          label: 'Sample Game: Enjin Farmer',
          items: [
            'guides/platform/enjin-farmer-sample-game/overview',
            'guides/platform/enjin-farmer-sample-game/unity',
            'guides/platform/enjin-farmer-sample-game/godot',
          ],
        },
      ],
    },
    {
      type: 'category',
      label: 'API Reference',
      className: 'sidebar-section sidebar-section--api',
      items: [
        'api-reference/api-reference',
        'api-reference/important-arguments',
        {
          type: 'category',
          label: 'Queries (Read)',
          items: [
            'api-reference/queries/transactions-queries',
            'api-reference/queries/collections-queries',
            'api-reference/queries/tokens-queries',
            'api-reference/queries/wallets-queries',
            'api-reference/queries/fuel-tank-queries',
            'api-reference/queries/marketplace-queries',
            'api-reference/queries/token-groups-queries',
            'api-reference/queries/nomination-pool-queries',
            'api-reference/queries/event-inbox-queries',
          ],
        },
        {
          type: 'category',
          label: 'Mutations (Write)',
          items: [
            'api-reference/mutations/transaction-mutations',
            'api-reference/mutations/collections-mutations',
            'api-reference/mutations/tokens-mutations',
            'api-reference/mutations/wallets-mutations',
            'api-reference/mutations/fuel-tanks-mutations',
            'api-reference/mutations/marketplace-mutations',
            'api-reference/mutations/token-groups-mutations',
            'api-reference/mutations/nomination-pool-mutations',
            'api-reference/mutations/event-inbox-mutations',
          ],
        },
        'api-reference/websocket-events',
      ],
    },
    {
      type: 'category',
      label: 'Blockchain',
      className: 'sidebar-section sidebar-section--blockchain',
      items: [
        'enjin-blockchain/enjin-blockchain',
        {
          type: 'category',
          label: 'Staking',
          items: [
            'enjin-blockchain/enjin-relaychain/validator-staking',
            'enjin-blockchain/enjin-relaychain/slashing',
            'guides/blockchain/relaychain/joining-nomination-pools',
            'guides/blockchain/relaychain/creating-nomination-pools',
            'enjin-blockchain/enjin-relaychain/stake-exchange-pallet',
            'guides/blockchain/relaychain/staking-integrtion-guide',
          ],
        },
        {
          type: 'category',
          label: 'Enjin Matrixchain Pallets',
          items: [
            'enjin-blockchain/enjin-matrixchain/multitoken-pallet',
            'enjin-blockchain/enjin-matrixchain/fuel-tank-pallet',
            'enjin-blockchain/enjin-matrixchain/marketplace-pallet',
          ],
        },
      ],
    },
    {
      type: 'category',
      label: 'Run a Node',
      className: 'sidebar-section sidebar-section--node',
      items: [
        'guides/blockchain/running-nodes/enjin-blockchain-nodes/enjin-blockchain-nodes',
        'guides/blockchain/running-nodes/enjin-blockchain-nodes/running-a-node',
        'guides/blockchain/running-nodes/enjin-blockchain-nodes/run-relaychain-node',
        'guides/blockchain/running-nodes/enjin-blockchain-nodes/run-matrixchain-node',
        {
          type: 'category',
          label: 'Validators',
          items: [
            'guides/blockchain/running-nodes/operating-relaychain-validator/running-a-validator',
            'guides/blockchain/running-nodes/operating-relaychain-validator/security-best-practices-for-validators',
            'guides/blockchain/running-nodes/operating-relaychain-validator/how-to-stop-validating',
          ],
        },
        'guides/blockchain/running-enjin-indexer',
      ],
    },
  ],
};

export default sidebars;
