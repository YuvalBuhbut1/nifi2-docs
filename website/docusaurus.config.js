// @ts-check
// Docusaurus site for the NiFi 2 docs. The Markdown lives in ../docs and stays plain .md,
// so the same files read nicely on GitLab/GitHub and here.
import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'NiFi 2 Docs',
  tagline: 'Build and run your data flows on Apache NiFi 2 💧',
  favicon: 'img/logo.svg',

  // Set SITE_URL / BASE_URL in CI (for example GitLab Pages) to where the site is served.
  url: process.env.SITE_URL || 'https://example.com',
  baseUrl: process.env.BASE_URL || '/',

  // HASH_ROUTER=1 builds a single-page offline bundle (open build/index.html from disk, no server needed).
  future: {experimental_router: process.env.HASH_ROUTER ? 'hash' : 'browser'},

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  markdown: {
    format: 'detect', // .md = plain CommonMark (HTML comments, ${...} and {...} are safe)
    mermaid: true,
    hooks: {onBrokenMarkdownLinks: 'throw', onBrokenMarkdownImages: 'throw'},
  },
  themes: [
    '@docusaurus/theme-mermaid',
    // Local full-text search (works on an internal network, no Algolia). Not available in the hash-router bundle.
    ...(process.env.HASH_ROUTER ? [] : [[
      '@easyops-cn/docusaurus-search-local',
      /** @type {import("@easyops-cn/docusaurus-search-local").PluginOptions} */
      ({hashed: true, docsDir: '../docs', indexBlog: false, docsRouteBasePath: '/', highlightSearchTermsOnTargetPage: true}),
    ]]),
  ],

  i18n: {defaultLocale: 'en', locales: ['en']},

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          path: '../docs',
          routeBasePath: '/',
          sidebarPath: './sidebars.js',
          exclude: ['assets/**'],
          // TODO(sierra): point this at the internal GitLab project to get "Edit this page" links.
          // editUrl: 'https://gitlab.example/sierra/nifi2-docs/-/edit/main/',
          showLastUpdateTime: false,
        },
        blog: false,
        theme: {customCss: './src/css/custom.css'},
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {respectPrefersColorScheme: true},
      docs: {sidebar: {hideable: true, autoCollapseCategories: true}},
      navbar: {
        title: 'NiFi 2 Docs',
        logo: {alt: 'NiFi 2 Docs', src: 'img/logo.svg'},
        items: [
          {type: 'doc', docId: 'start-here/welcome', label: '🏁 Start here', position: 'left'},
          {type: 'doc', docId: 'building-flows/README', label: '🛠️ Building flows', position: 'left'},
          {type: 'doc', docId: 'cheat-sheet/README', label: '🧰 Cheat Sheet', position: 'left'},
          {type: 'doc', docId: 'more/nifi-faq', label: '❓ FAQ', position: 'left'},
        ],
      },
      footer: {
        style: 'dark',
        copyright: `Team Sierra · Data in Motion 💙 · Written for Apache NiFi 2.13`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        additionalLanguages: ['groovy', 'bash', 'json', 'yaml', 'sql', 'python', 'java', 'properties'],
      },
      mermaid: {theme: {light: 'neutral', dark: 'dark'}},
    }),
};

export default config;
