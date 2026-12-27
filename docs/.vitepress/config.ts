import { defineConfig } from 'vitepress'
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

// chatmap Pages, built with VitePress (migration branch).
// Language scheme: filename pairs, no locale routing —
// sample-meeting-search.md -> sample-meeting-search.html (JA),
// sample-meeting-search.en.md -> sample-meeting-search.en.html (EN),
// examples/chat-ja.md -> examples/chat-ja.html,
// so every URL stays exactly as it was before the migration.

const srcDir = resolve(dirname(fileURLToPath(import.meta.url)), '..')

// --- language pair map ---------------------------------------------------
// A page's language is taken from its own frontmatter `lang` (the same
// value the footer note already switches on), never guessed from the
// filename alone: chatmap mixes three naming shapes — "-ja"/"-en"
// suffixes in examples/, ".en" suffixes at the root, and unpaired bare
// pages (the entrance group is English only). The stem folds each pair
// into one entry: values are source paths. PairLink reads this map to
// offer only the languages a page exists in.
const EXCLUDED_DIRS = new Set(['public', '.vitepress', 'node_modules'])

function scanMarkdown(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    if (EXCLUDED_DIRS.has(name)) continue
    const full = join(dir, name)
    if (statSync(full).isDirectory()) scanMarkdown(full, out)
    else if (name.endsWith('.md'))
      out.push(relative(srcDir, full).split('\\').join('/'))
  }
  return out
}

type Lang = 'en' | 'ja'
type LangMap = Record<string, { en?: string; ja?: string }>

const stemOf = (rel: string) =>
  rel
    .replace(/-(ja|en)\.md$/, '')
    .replace(/\.(ja|en)\.md$/, '')
    .replace(/\.md$/, '')

function pageLang(rel: string): Lang {
  const head = readFileSync(join(srcDir, rel), 'utf8').slice(0, 600)
  const fm = head.match(/^---\r?\n[\s\S]*?^lang:\s*(en|ja)\s*$/m)
  if (fm) return fm[1] as Lang
  const suffix = rel.match(/[.-](ja|en)\.md$/)
  if (suffix) return suffix[1] as Lang
  return 'en'
}

const langMap: LangMap = {}
for (const rel of scanMarkdown(srcDir)) {
  const lang = pageLang(rel)
  ;(langMap[stemOf(rel)] ??= {})[lang] = rel
}

// --- per-language sidebars -----------------------------------------------
// The same sections and items as the old single sidebar, split by
// language: a page lists only pages of its own language. The entrance
// exists in both languages since 2026-12-25 (index-ja.md), as does
// the examples index. The keifu pages (examples/keifu and keifu-ja)
// are history pages since 2026-12-26 and are deliberately unlisted:
// they stay at their URLs as the record of the move.
// (examples/index.md and examples/index-ja.md fold into one stem in
// the pair map).
// VitePress resolves the multi-sidebar object by '/'-segment count and,
// among keys of equal length, in config order (first prefix match
// wins), so keys are emitted longest-first within each segment group.
// The sidebar is the family's book tree (the Rex-docs shape): a Portal
// link at the very top (the cover), then one chapter per tool in
// family order — keifu · ohgi · holon · keifu-3d · keifu-tui ·
// keifu-balloon · chatmap. The Portal link is rendered by the theme's
// sidebar-nav-before slot (see theme/index.ts), not by an item in
// this data: a linked item here would enter VitePress's flat prev/next
// list and surface as a new-tab "next" pager on every page the
// sidebar does not list. The chatmap chapter is expanded and holds this
// site's own sections and their pages exactly as before, nested one
// level in; each sibling chapter is collapsed and lists only that
// tool's principal pages (its guide and headline samples, in the
// labels its own sidebar uses), at the version in this sidebar's
// language where one exists.
// Family links carry target: '_self' on the item itself: VPLink honours
// an item's own target over its external-link default, so moving
// between chapters stays in the same tab with no theme override.
const FAM = 'https://taisukey.github.io'
const famPage = (text: string, path: string) => ({
  text,
  link: FAM + path,
  target: '_self'
})
const famChapter = (
  text: string,
  path: string,
  items: ReturnType<typeof famPage>[]
) => ({
  text,
  link: FAM + path,
  target: '_self',
  collapsed: true,
  items
})
const sidebarEn = [
  famChapter('keifu', '/keifu/', [
    famPage('Guide', '/keifu/guide.html'),
    famPage('Grammar', '/keifu/grammar.html'),
    famPage('Converters', '/keifu/converters.html'),
    famPage('Performance', '/keifu/performance.en.html'),
    famPage('Samples', '/keifu/samples.en.html')
  ]),
  famChapter('ohgi', '/ohgi/', [
    famPage('Demo', '/ohgi/demo.en.html'),
    famPage('Showcase', '/ohgi/sample-showcase.en.html'),
    famPage('Meeting sample', '/ohgi/sample-meeting.en.html'),
    famPage('Gauge sample', '/ohgi/sample-gauge.en.html'),
    famPage('Missing values', '/ohgi/docs/missing.en.html')
  ]),
  famChapter('holon', '/holon/', [
    famPage('Demo', '/holon/demo.en.html'),
    famPage('Photo demo', '/holon/demo-photo.en.html'),
    famPage('Meeting sample', '/holon/sample-meeting.en.html'),
    famPage('Fridge sample', '/holon/sample-fridge.en.html'),
    famPage('CSV format', '/holon/docs/csv-format.html'),
    famPage('Measured, not promised', '/holon/docs/measured.html')
  ]),
  famChapter('keifu-3d', '/keifu-3d/index.en.html', [
    famPage('Viewer', '/keifu-3d/proto3d2.en.html'),
    famPage('README', '/keifu-3d/README.html'),
    famPage('SKILL', '/keifu-3d/skills/keifu-3d/SKILL.html')
  ]),
  famChapter('keifu-tui', '/keifu-tui/', [
    famPage('Camp-gear sample', '/keifu-tui/sample-camp-gear.en.html'),
    famPage('Meeting-ledger sample', '/keifu-tui/sample-meeting.en.html'),
    famPage('Missing quantities', '/keifu-tui/docs/missing.html'),
    famPage('Architecture spec', '/keifu-tui/docs/architecture-spec.html'),
    famPage('Measured', '/keifu-tui/docs/measured.html')
  ]),
  famChapter('keifu-balloon', '/keifu-balloon/index.en.html', [
    famPage(
      'Sample: morning standup',
      '/keifu-balloon/sample-standup.en.html'
    ),
    famPage(
      'Sample: family video call',
      '/keifu-balloon/sample-family.en.html'
    ),
    famPage('Playground', '/keifu-balloon/playground.en.html'),
    famPage(
      'Playback from audio',
      '/keifu-balloon/whisper-proto/balloon.en.html'
    ),
    famPage('Embed — the embed player', '/keifu-balloon/EMBED.en.html'),
    famPage('Skin specification', '/keifu-balloon/SKIN.en.html')
  ]),
  {
    text: 'chatmap',
    collapsed: false,
    items: [
      { text: 'Entrance — one JSON in', link: '/' },
      { text: 'Examples', link: '/examples/' },
      {
        text: 'Samples — Chat map',
        items: [
          { text: 'Chat map (English)', link: '/examples/chat-en.html' },
          { text: 'v2 (English)', link: '/examples/chat-v2-en.html' },
          { text: 'v1 (English)', link: '/examples/chat-v1-en.html' }
        ]
      },
      {
        text: 'Samples — Parts list',
        items: [
          { text: 'Parts list (English)', link: '/examples/bom-en.html' },
          { text: 'v2 (English)', link: '/examples/bom-v2-en.html' },
          { text: 'v1 (English)', link: '/examples/bom-v1-en.html' }
        ]
      },
      {
        text: 'Samples — Meetings and quotes',
        items: [
          { text: 'Cross-meeting search (English)', link: '/sample-meeting-search.en.html' },
          { text: 'Quote drawer (English)', link: '/sample-quote-drawer.en.html' }
        ]
      }
    ]
  }
]
const sidebarJa = [
  famChapter('keifu', '/keifu/index.ja.html', [
    famPage('ガイド', '/keifu/guide.ja.html'),
    famPage('文法', '/keifu/grammar.ja.html'),
    famPage('変換', '/keifu/converters.ja.html'),
    famPage('性能', '/keifu/performance.html'),
    famPage('見本', '/keifu/samples.html')
  ]),
  famChapter('ohgi', '/ohgi/README.ja.html', [
    famPage('デモ（日本語）', '/ohgi/demo.html'),
    famPage('見本帳', '/ohgi/sample-showcase.html'),
    famPage('会議の見本', '/ohgi/sample-meeting.html'),
    famPage('計器の見本', '/ohgi/sample-gauge.html'),
    famPage('欠けの文法', '/ohgi/docs/missing.html')
  ]),
  famChapter('holon', '/holon/README.ja.html', [
    famPage('デモ', '/holon/demo.html'),
    famPage('写真デモ', '/holon/demo-photo.html'),
    famPage('会議の見本', '/holon/sample-meeting.html'),
    famPage('冷蔵庫の見本', '/holon/sample-fridge.html'),
    famPage('CSV形式', '/holon/docs/csv-format.ja.html'),
    famPage('実測の記録', '/holon/docs/measured.ja.html')
  ]),
  famChapter('keifu-3d', '/keifu-3d/', [
    famPage('ビューア', '/keifu-3d/proto3d2.html'),
    famPage('日本語 README', '/keifu-3d/README.ja.html'),
    famPage('SKILL', '/keifu-3d/skills/keifu-3d/SKILL.ja.html')
  ]),
  famChapter('keifu-tui', '/keifu-tui/README.ja.html', [
    famPage('キャンプ道具の見本', '/keifu-tui/sample-camp-gear.html'),
    famPage('会議台帳の見本', '/keifu-tui/sample-meeting.html'),
    famPage('欠けの個数', '/keifu-tui/docs/missing.ja.html'),
    famPage('設計仕様', '/keifu-tui/docs/architecture-spec.ja.html'),
    famPage('実測', '/keifu-tui/docs/measured.ja.html')
  ]),
  famChapter('keifu-balloon', '/keifu-balloon/', [
    famPage('見本：朝のスタンドアップ', '/keifu-balloon/sample-standup.html'),
    famPage('見本：家族のビデオ通話', '/keifu-balloon/sample-family.html'),
    famPage('プレイグラウンド', '/keifu-balloon/playground.html'),
    famPage('音声からの再生', '/keifu-balloon/whisper-proto/balloon.html'),
    famPage('埋め込み版の案内', '/keifu-balloon/EMBED.html'),
    famPage('スキン仕様', '/keifu-balloon/SKIN.html')
  ]),
  {
    text: 'chatmap',
    collapsed: false,
    items: [
      { text: '入口 — 1つの JSON から', link: '/index-ja.html' },
      { text: '作例一覧', link: '/examples/index-ja.html' },
      {
        text: '見本 — チャットの地図',
        items: [
          { text: 'チャット地図（日本語）', link: '/examples/chat-ja.html' },
          { text: 'v2（日本語）', link: '/examples/chat-v2-ja.html' },
          { text: 'v1（日本語）', link: '/examples/chat-v1-ja.html' }
        ]
      },
      {
        text: '見本 — 部品表の地図',
        items: [
          { text: '部品表（日本語）', link: '/examples/bom-ja.html' },
          { text: 'v2（日本語）', link: '/examples/bom-v2-ja.html' },
          { text: 'v1（日本語）', link: '/examples/bom-v1-ja.html' }
        ]
      },
      {
        text: '見本 — 会議と引用',
        items: [
          { text: '発話の横断検索', link: '/sample-meeting-search.html' },
          { text: '引用ドロワー', link: '/sample-quote-drawer.html' }
        ]
      }
    ]
  }
]

const sidebarByKey: Record<string, typeof sidebarEn> = {}
{
  const entries: [string, typeof sidebarEn][] = []
  for (const langs of Object.values(langMap)) {
    if (langs.en) entries.push(['/' + langs.en.replace(/\.md$/, ''), sidebarEn])
    if (langs.ja) entries.push(['/' + langs.ja.replace(/\.md$/, ''), sidebarJa])
  }
  // The entrance routes ('/' and '/examples/') are index pages, which
  // no stem key prefix-matches; both are English, so they take the
  // English sidebar. They sort last (fewest segments).
  entries.push(['/', sidebarEn])
  entries.push(['/examples/', sidebarEn])
  entries.sort((a, b) => {
    const seg = b[0].split('/').length - a[0].split('/').length
    return seg !== 0 ? seg : b[0].length - a[0].length
  })
  for (const [key, sidebar] of entries) sidebarByKey[key] = sidebar
}

export default defineConfig({

  // Replace the default theme's sidebar with a copy whose
  // visually-hidden aria label follows the page language
  // (see theme/VPSidebar.vue and theme/page-lang.ts).
  vite: {
    resolve: {
      alias: [
        {
          find: /^.*\/VPSidebar\.vue$/,
          replacement: fileURLToPath(
            new URL('./theme/VPSidebar.vue', import.meta.url)
          )
        }
      ]
    }
  },
  base: '/chatmap/',
  lang: 'en',
  // Each page's <html lang> follows the page's own language, taken from
  // the same frontmatter `lang` the pair map above is built from, so an
  // English page no longer serves lang="ja" (and vice versa).
  transformPageData(pageData) {
    pageData.lang = pageLang(pageData.relativePath)
  },
  // The SSR shell stamps <html lang> from the site-wide lang only, so
  // the per-page value above never reaches the served bytes. Rewrite
  // the attribute in the built files, from the same pageLang source.
  buildEnd(siteConfig) {
    for (const rel of scanMarkdown(srcDir)) {
      const file = join(siteConfig.outDir, rel.replace(/\.md$/, '.html'))
      if (!existsSync(file)) continue
      const html = readFileSync(file, 'utf8')
      const fixed = html.replace(/<html lang="[^"]*"/, `<html lang="${pageLang(rel)}"`)
      if (fixed !== html) writeFileSync(file, fixed)
    }
  },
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
  // Body links into the family (anything under taisukey.github.io)
  // open in the same tab. VitePress's link plugin adds target="_blank"
  // to every external link that carries no target yet, and its client
  // router leaves any link that HAS a target attribute alone -- so
  // pre-setting target="_self" on family links before that rule
  // renders them gives same-tab navigation with no router hijack.
  // Links anywhere else keep the default new-tab behaviour.
  markdown: {
    config(md) {
      const renderLinkOpen = md.renderer.rules.link_open
      md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
        const token = tokens[idx]
        const href = token.attrGet('href') ?? ''
        if (
          href === 'https://taisukey.github.io' ||
          href.startsWith('https://taisukey.github.io/')
        ) {
          token.attrSet('target', '_self')
        }
        return renderLinkOpen
          ? renderLinkOpen(tokens, idx, options, env, self)
          : self.renderToken(tokens, idx, options)
      }
    }
  },
  themeConfig: {
    logo: '/favicon.svg',
    search: { provider: 'local' },
    // Custom field: the language pair map built above, read by PairLink.
    langMap,
    // No static `nav` here: themeConfig.nav is one global array, so it
    // cannot follow the page language. The top nav is rendered by the
    // theme's LangNav component instead (labels and link targets per
    // page language, reactive across SPA navigation).
    sidebar: sidebarByKey
  }
})
