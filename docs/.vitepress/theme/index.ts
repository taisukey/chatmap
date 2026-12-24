import DefaultTheme from 'vitepress/theme'
import { h } from 'vue'
import './custom.css'
import Footer from './Footer.vue'
import LangNav from './LangNav.vue'
import PairLink from './PairLink.vue'
import PageScript from './PageScript.vue'
export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'doc-after': () => h(Footer),
      // The top nav follows the page language (themeConfig.nav is a
      // single global array and cannot), in the desktop bar and in the
      // mobile nav screen alike.
      'nav-bar-content-before': () => h(LangNav),
      'nav-screen-content-before': () => h(LangNav, { screen: true }),
      // The language switcher sits at the top of the sidebar, so every
      // page that has a sidebar offers the languages it exists in.
      'sidebar-nav-before': () =>
        h('div', { class: 'side-lang' }, [h(PairLink)])
    })
  },
  enhanceApp({ app }) {
    app.component('PairLink', PairLink)
    app.component('PageScript', PageScript)
  }
}
