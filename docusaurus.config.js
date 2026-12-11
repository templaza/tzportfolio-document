// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// See: https://docusaurus.io/docs/api/docusaurus-config

import {themes as prismThemes} from 'prism-react-renderer';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'TZ Portfolio',
  tagline: 'The advanced, open source portfolio extension for Joomla — extend it with Add-ons, design it with Styles and Layouts.',
  favicon: 'img/favicon.png',

  future: {
    v4: true,
  },

  // Production URL. When a custom domain (e.g. docs.tzportfolio.com) is set up,
  // change `url` to it, set `baseUrl` to '/', and add a static/CNAME file.
  url: 'https://templaza.github.io',
  baseUrl: '/tzportfolio-document/',

  organizationName: 'templaza',
  projectName: 'tzportfolio-document',
  deploymentBranch: 'deploy',
  trailingSlash: false,
  onBrokenLinks: 'throw',

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  plugins: [
    require.resolve('./plugins/lightbox'),
  ],

  themes: [
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      /** @type {import("@easyops-cn/docusaurus-search-local").PluginOptions} */
      ({
        hashed: true,
        indexBlog: false,
        docsRouteBasePath: '/',
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
      }),
    ],
  ],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.js',
          editUrl: 'https://github.com/templaza/tzportfolio-document/tree/main',
          showLastUpdateTime: false,
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
        sitemap: {
          changefreq: 'weekly',
          priority: 0.5,
          filename: 'sitemap.xml',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/logo.png',
      navbar: {
        title: 'TZ Portfolio',
        logo: {
          alt: 'TZ Portfolio Logo',
          src: 'img/logo.png',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'tutorialSidebar',
            position: 'left',
            label: 'Introduction',
          },
          {
            to: '/category/getting-started',
            position: 'left',
            label: 'Getting Started',
          },
          {
            to: '/category/developer-guide',
            position: 'left',
            label: 'Developers',
          },
          {
            href: 'https://github.com/templaza/tz_portfolio/releases/latest',
            label: 'Download',
            position: 'left',
          },
          {
            href: 'https://tzportfolio.com/',
            label: 'Home Page',
            position: 'right',
          },
          {
            href: 'https://demo.tzportfolio.com/',
            label: 'Demo',
            position: 'right',
          },
          {
            href: 'https://github.com/templaza/tz_portfolio',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'light',
        links: [
          {
            title: 'TZ Portfolio',
            items: [
              {
                html: `
                <p>An advanced, open source portfolio extension for Joomla, built by TemPlaza since 2014. Extend it with Add-ons and design it with Styles.</p>
              `,
              },
            ],
          },
          {
            title: 'Product',
            items: [
              {
                label: 'Home Page',
                href: 'https://tzportfolio.com',
              },
              {
                label: 'Download',
                href: 'https://github.com/templaza/tz_portfolio/releases/latest',
              },
              {
                label: 'Live Demo',
                href: 'https://demo.tzportfolio.com',
              },
              {
                label: 'Pricing',
                href: 'https://tzportfolio.com/pricing.html',
              },
            ],
          },
          {
            title: 'Support',
            items: [
              {
                label: 'Documentation',
                to: '/intro',
              },
              {
                label: 'Report an Issue',
                href: 'https://github.com/templaza/tz_portfolio/issues',
              },
              {
                label: 'Discussion Forum',
                href: 'https://github.com/templaza/tz_portfolio/discussions',
              },
              {
                label: 'Translate on Transifex',
                href: 'https://www.transifex.com/templaza-com/tz-portfolio',
              },
            ],
          },
          {
            title: 'Community',
            items: [
              {
                label: 'Facebook Group',
                href: 'https://www.facebook.com/groups/tzportfolio',
              },
              {
                label: 'Rate TZ Portfolio on JED',
                href: 'https://extensions.joomla.org/extension/directory-a-documentation/portfolio/tz-portfolio/',
              },
              {
                label: 'YouTube Channel',
                href: 'https://www.youtube.com/channel/UCrLN8LMXTyTahwDKzQ-YOqg/videos',
              },
              {
                label: 'TemPlaza',
                href: 'https://www.templaza.com',
              },
            ],
          },
        ],
        copyright: `© 2011–${new Date().getFullYear()} TZ Portfolio. Powered by TemPlaza.com`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        additionalLanguages: ['php', 'bash', 'ini', 'scss', 'json'],
      },
    }),
};

export default config;
