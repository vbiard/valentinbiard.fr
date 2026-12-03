import { h } from 'vue'
import DefaultTheme, { VPButton } from 'vitepress/theme'
import HomeServicesTitle from './HomeServicesTitle.vue'
import HomeSkills from './HomeSkills.vue'
import HomeContact from './HomeContact.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('VPButton', VPButton)
  },
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'home-features-before': () => h(HomeServicesTitle),
      'home-features-after': () => [h(HomeSkills), h(HomeContact)],
    })
  }
}
