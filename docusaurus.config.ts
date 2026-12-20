import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'BlanketOps',
  tagline: 'Deterministic Software Delivery on Kubernetes',
  favicon: 'img/favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Production URL of the site (apex domain; docs live at /docs on the
  // environments-docs site).
  url: 'https://blanketops.dev',
  baseUrl: '/',

  organizationName: 'blanketops',
  projectName: 'environments-site',

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        // Single-page marketing site — no docs or blog plugins. Product
        // documentation lives on the environments-docs site under /docs/.
        docs: false,
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/social-card.png',
    colorMode: {
      defaultMode: 'dark',
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'BlanketOps',
      logo: {
        alt: 'BlanketOps Logo',
        src: 'img/logo.png',
      },
      items: [
        {
          href: 'https://blanketops.dev/docs/',
          label: 'Docs',
          position: 'left',
        },
        {
          href: 'https://github.com/blanketops/environments',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Project',
          items: [
            {
              label: 'Documentation',
              href: 'https://blanketops.dev/docs/',
            },
            {
              label: 'GitHub',
              href: 'https://github.com/blanketops/environments',
            },
          ],
        },
        {
          title: 'Community',
          items: [
            {
              label: 'Contributing',
              href: 'https://blanketops.dev/docs/Community/contributing/',
            },
            {
              label: 'Code of Conduct',
              href: 'https://blanketops.dev/docs/Community/code-of-conduct/',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} BlanketOps. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
