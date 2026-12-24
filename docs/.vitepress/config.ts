import { defineConfig } from 'vitepress'

// chatmap Pages, built with VitePress (migration branch).
// Language scheme: filename pairs, no locale routing —
// sample-meeting-search.md -> sample-meeting-search.html (JA),
// sample-meeting-search.en.md -> sample-meeting-search.en.html (EN),
// examples/chat-ja.md -> examples/chat-ja.html,
// so every URL stays exactly as it was before the migration.
export default defineConfig({
  base: '/chatmap/',
  lang: 'ja',
  title: 'chatmap',
  description:
    'One JSON in — graph, cards and tree out. A zero-dependency, single-file tool for mapping chats.',
  // Markdown under public/ is verbatim cargo (it preserves raw URLs),
  // never a page source.
  srcExclude: ['public/**/*.md'],
  head: [
    ['link', { rel: 'icon', href: '/chatmap/favicon.svg', type: 'image/svg+xml' }],
    // Cloudflare Web Analytics — the same beacon (same token) trialled
    // on the portal entrance, in this one place so every built page
    // carries it. Pages served verbatim from public/ do not.
    [
      'script',
      {
        type: 'module',
        src: 'https://static.cloudflareinsights.com/beacon.min.js',
        'data-cf-beacon': '{"token": "19c172fd8ada47ccb23fe0aa09e2aa4d"}'
      }
    ]
  ],
  themeConfig: {
    logo: '/favicon.svg',
    search: { provider: 'local' },
    nav: [
      { text: 'Home', link: 'https://taisukey.github.io/' },
      { text: '入口', link: '/' },
      { text: 'Examples', link: '/examples/' },
      { text: '発話の横断検索', link: '/sample-meeting-search.html' },
      { text: '引用ドロワー', link: '/sample-quote-drawer.html' },
      { text: 'studiotico.com', link: 'https://studiotico.com' }
    ],
    sidebar: [
      {
        text: 'chatmap',
        items: [
          { text: '入口 — one JSON in', link: '/' },
          { text: 'Examples 一覧', link: '/examples/' },
          { text: 'keifu has moved', link: '/examples/keifu.html' }
        ]
      },
      {
        text: '見本 — チャットの地図',
        items: [
          { text: 'チャット地図（日本語）', link: '/examples/chat-ja.html' },
          { text: 'Chat map (English)', link: '/examples/chat-en.html' },
          { text: 'v2（日本語）', link: '/examples/chat-v2-ja.html' },
          { text: 'v2 (English)', link: '/examples/chat-v2-en.html' },
          { text: 'v1（日本語）', link: '/examples/chat-v1-ja.html' }
        ]
      },
      {
        text: '見本 — 部品表の地図',
        items: [
          { text: '部品表（日本語）', link: '/examples/bom-ja.html' },
          { text: 'Parts list (English)', link: '/examples/bom-en.html' },
          { text: 'v2（日本語）', link: '/examples/bom-v2-ja.html' },
          { text: 'v2 (English)', link: '/examples/bom-v2-en.html' },
          { text: 'v1（日本語）', link: '/examples/bom-v1-ja.html' }
        ]
      },
      {
        text: '見本 — 会議と引用',
        items: [
          { text: '発話の横断検索', link: '/sample-meeting-search.html' },
          { text: 'Cross-meeting search (English)', link: '/sample-meeting-search.en.html' },
          { text: '引用ドロワー', link: '/sample-quote-drawer.html' },
          { text: 'Quote drawer (English)', link: '/sample-quote-drawer.en.html' }
        ]
      }
    ]
  }
})
