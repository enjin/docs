// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import {themes as prismThemes} from 'prism-react-renderer';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Enjin Documentation',
  tagline: 'Official Documentation for Enjin',
  favicon: 'img/favicon.ico',

  // Set the production url of your site here
  url: 'https://docs.enjin.io',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'enjin', // Usually your GitHub org/user name.
  projectName: 'docs', // Usually your repo name.
  deploymentBranch: 'gh-pages',
  trailingSlash: false,
  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'throw',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  plugins: [
    [
      '@docusaurus/plugin-client-redirects',
      {
        redirects: [
          {from: '/enjin-products/enjin-tech-stack', to: '/getting-started/introduction'},
          {from: '/enjin-blockchain/enjin-relaychain', to: '/enjin-blockchain/infrastructure'},
          {from: '/enjin-blockchain/enjin-matrixchain', to: '/enjin-blockchain/infrastructure'},
          {from: '/guides/blockchain/running-enjin-indexer', to: '/enjin-blockchain/infrastructure'},
          {
            from: '/enjin-blockchain-nodes/building-from-source',
            to: '/guides/blockchain/running-nodes/about-enjin-blockchain-nodes',
          },
          {
            from: '/guides/platform/advanced-mechanics/enforced-rarity',
            to: '/guides/platform/managing-tokens/creating-collections',
          },
          // Category pages that the generated sidebar used to create
          {from: ['/category/getting-started', '/category/enjin-products'], to: '/getting-started/introduction'},
          {from: ['/category/integration-guides', '/category/platform'], to: '/enjin-platform'},
          {from: '/category/blockchain', to: '/enjin-blockchain/infrastructure'},
          {from: '/category/relaychain', to: '/enjin-blockchain/enjin-relaychain/validator-staking'},
          {
            from: '/category/running-nodes',
            to: '/guides/blockchain/running-nodes/about-enjin-blockchain-nodes',
          },
          {
            from: '/category/operating-a-relaychain-validator',
            to: '/guides/blockchain/running-nodes/operating-relaychain-validator/run-a-validator',
          },
        ],
      },
    ],
  ],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: '/', // Serve the docs at the site's root
          sidebarPath: './sidebars.js',
          editUrl: 'https://github.com/enjin/docs/tree/master/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      //Search Engine
      algolia: {
        appId: 'D5SPTI7JN9',
        // Public API key: it is safe to commit it
        apiKey: '65206337c8bc339a16dc564f61480400',
        indexName: 'enjin',
        contextualSearch: true,
        searchPagePath: 'search',
        insights: true,
      },
      tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 5,
    },
      image: 'img/social-card.jpg',
      navbar: {
        title: 'Enjin',
        logo: {
          alt: 'Enjin Logo',
          src: 'img/logo.svg',
        },
        items: [
          // Each tab links to the first page of a sidebar section. activeBaseRegex
          // decides which tab is highlighted, from the page URL.
          {
            to: '/getting-started/introduction',
            label: 'Start Here',
            position: 'left',
            activeBaseRegex: '^/(getting-started/(introduction|quick-start-guide)|enjin-products/)',
          },
          {
            to: '/enjin-platform',
            label: 'Build',
            position: 'left',
            activeBaseRegex: '^/(enjin-platform|tools|guides/platform/|getting-started/(using-|how-to-use-graphql))',
          },
          {
            to: '/api-reference',
            label: 'API Reference',
            position: 'left',
            activeBaseRegex: '^/api-reference',
          },
          {
            to: '/enjin-blockchain/infrastructure',
            label: 'Blockchain',
            position: 'left',
            activeBaseRegex: '^/(enjin-blockchain/|guides/blockchain/relaychain/)',
          },
          {
            to: '/guides/blockchain/running-nodes/about-enjin-blockchain-nodes',
            label: 'Run a Node',
            position: 'left',
            activeBaseRegex: '^/guides/blockchain/running-nodes/',
          },
          {
            type: 'dropdown',
            label: 'Resources',
            position: 'left',
            items: [
              // href, not to: the Tools page sits under Build, so only that tab should light up
              {href: '/tools', label: 'Tools'},
              {href: 'https://console.enjin.io', label: 'Blockchain Console'},
              {href: 'https://chatgpt.com/g/g-678f70643d2c8191a78baff699e46e5f-enjin-platform-ai', label: 'AI Assistant'},
              {href: 'https://enjin.io/changelog', label: 'Changelog'},
              {href: 'https://www.enjinstatus.com/', label: 'Service Status'},
            ],
          },
          {
            href: 'https://platform.enjin.io',
            label: 'Open Platform',
            position: 'right',
            className: 'navbar__platform-link',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Docs',
            items: [
              {
                label: 'Start Here',
                to: 'getting-started/introduction',
              },
              {
                label: 'Build',
                to: 'enjin-platform',
              },
              {
                label: 'API Reference',
                to: 'api-reference',
              },
              {
                label: 'Enjin Blockchain',
                to: 'enjin-blockchain/infrastructure',
              },
              {
                label: 'Run a Node',
                to: 'guides/blockchain/running-nodes/about-enjin-blockchain-nodes',
              },
            ],
          },
          {
            title: 'Community',
            items: [
              {
                label: 'Telegram',
                href: 'https://enj.in/telegram',
              },
              {
                label: 'Discord',
                href: 'https://enj.in/discord',
              },
              {
                label: 'X',
                href: 'https://enj.in/twitter',
              },
            ],
          },
          {
            title: 'More',
            items: [
              {
                label: 'Enjin Support',
                href: 'https://enj.in/support',
              },
              {
                label: 'GitHub',
                href: 'https://github.com/enjin/',
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} Enjin Pte. Ltd.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        additionalLanguages: ['csharp', 'http', 'bash', 'php'],
      },
    }),
};

export default config;
