<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'

const { page } = useData()

// Filename-pair language scheme (no locale routing, URLs unchanged).
// chatmap's originals carry no inline language lines (paired pages link
// only back to the entrance), so this table stays empty: no PairLink is
// injected into page bodies. Both languages of every pair are listed in
// the sidebar instead.
const PAIRS: Record<string, { cur: 'en' | 'ja'; href: string }> = {}

const pair = computed(() => {
  const p = PAIRS[page.value.relativePath]
  return p ? { current: p.cur, href: withBase(p.href) } : null
})
</script>

<template>
  <p class="pair-link" v-if="pair">
    <template v-if="pair.current === 'en'"><b>English</b> · <a :href="pair.href">日本語</a></template>
    <template v-else><a :href="pair.href">English</a> · <b>日本語</b></template>
  </p>
</template>
