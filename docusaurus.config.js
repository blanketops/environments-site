const {themes} = require('prism-react-renderer');

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config = {
  title: 'BlanketOps Environments',
  tagline: 'Deterministic Software Delivery on Kubernetes',
  favicon: 'img/favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
    // From 3.10, v4 also switches the build to the Rspack-based "faster"
    // bundler, which needs the separate @docusaurus/faster package. Keep the
    // webpack build, as the docs site does.
    faster: false,
  },

  // Production URL of the site (apex domain; product docs live at /docs on
  // the environments-docs site, proxied via static/_redirects).
  url: 'https://blanketops.dev',
  baseUrl: '/',

  organizationName: 'blanketops',
  projectName: 'environments-site',

  onBrokenLinks: 'warn',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        // Landing-page site — no docs or blog plugins. Product documentation
        // lives on the environments-docs site under /docs/.
        docs: false,
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      },
    ],
  ],

  themeConfig: {
    image: 'img/social-card.png',
    colorMode: {
      defaultMode: 'dark',
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'BlanketOps Environments',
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
      theme: themes.github,
      darkTheme: themes.dracula,
    },
  },
};

module.exports = config;