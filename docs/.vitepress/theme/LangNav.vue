<script setup lang="ts">
import { computed, inject } from 'vue'
import { useData, withBase } from 'vitepress'

const props = defineProps<{ screen?: boolean }>()

const { page, theme, frontmatter } = useData()

// Top nav, split by page language. themeConfig.nav is a single global
// array, so the old static nav showed the same (mostly Japanese) labels
// on every page. This component takes the current page's language from
// theme.langMap — the pair map config.ts builds from each page's
// frontmatter `lang`, the same source PairLink uses — so the labels and
// the link targets follow the page, both in the SSG HTML and after
// client-side SPA navigation (useData is reactive to route changes).
type LangMap = Record<string, { en?: string; ja?: string }>
type Lang = 'en' | 'ja'

const lang = computed<Lang>(() => {
  const rel = page.value.relativePath
  const map = (theme.value as { langMap?: LangMap }).langMap ?? {}
  for (const langs of Object.values(map)) {
    for (const l of ['en', 'ja'] as const) {
      if (langs[l] === rel) return l
    }
  }
  return frontmatter.value.lang === 'ja' ? 'ja' : 'en'
})

const NAV: Record<Lang, { text: string; link: string }[]> = {
  en: [
    { text: 'Home', link: 'https://taisukey.github.io/' },
    { text: 'Entrance', link: '/' },
    { text: 'Examples', link: '/examples/' },
    { text: 'Meeting search', link: '/sample-meeting-search.en.html' },
    { text: 'Quote drawer', link: '/sample-quote-drawer.en.html' },
    { text: 'studiotico.com', link: 'https://studiotico.com' }
  ],
  ja: [
    { text: 'Home', link: 'https://taisukey.github.io/' },
    { text: '入口', link: '/' },
    { text: '作例一覧', link: '/examples/index-ja.html' },
    { text: '発話の横断検索', link: '/sample-meeting-search.html' },
    { text: '引用ドロワー', link: '/sample-quote-drawer.html' },
    { text: 'studiotico.com', link: 'https://studiotico.com' }
  ]
}

const items = computed(() =>
  NAV[lang.value].map((item) => {
    const external = /^https?:\/\//.test(item.link)
    const family =
      item.link === 'https://taisukey.github.io' ||
      item.link.startsWith('https://taisukey.github.io/')
    return {
      ...item,
      external,
      target: external ? (family ? '_self' : '_blank') : undefined,
      href: external ? item.link : withBase(item.link)
    }
  })
)

// Present only inside the mobile nav screen (provided by VPNav); the
// desktop bar instance gets the default and simply does not close.
const closeScreen = inject<(() => void) | undefined>('close-screen', undefined)
</script>

<template>
  <nav
    v-if="props.screen"
    class="lang-nav-screen"
    aria-label="Main Navigation"
  >
    <a
      v-for="item in items"
      :key="item.href"
      class="lang-nav-screen-link"
      :href="item.href"
      :target="item.target"
      :rel="item.external ? 'noreferrer' : undefined"
      @click="closeScreen?.()"
      >{{ item.text }}</a
    >
  </nav>
  <nav v-else class="lang-nav" aria-label="Main Navigation">
    <a
      v-for="item in items"
      :key="item.href"
      class="lang-nav-link"
      :href="item.href"
      :target="item.target"
      :rel="item.external ? 'noreferrer' : undefined"
      >{{ item.text }}</a
    >
  </nav>
</template>

<style scoped>
.lang-nav {
  display: none;
}
@media (min-width: 768px) {
  .lang-nav {
    display: flex;
  }
}
.lang-nav-link {
  display: flex;
  align-items: center;
  padding: 0 12px;
  line-height: var(--vp-nav-height);
  font-size: 14px;
  font-weight: 500;
  color: var(--vp-c-text-1);
  transition: color 0.25s;
}
.lang-nav-link:hover {
  color: var(--vp-c-brand-1);
}
.lang-nav-screen-link {
  display: block;
  border-bottom: 1px solid var(--vp-c-divider);
  padding: 12px 0 11px;
  line-height: 24px;
  font-size: 14px;
  font-weight: 500;
  color: var(--vp-c-text-1);
  transition:
    border-color 0.25s,
    color 0.25s;
}
.lang-nav-screen-link:hover {
  color: var(--vp-c-brand-1);
}
</style>
