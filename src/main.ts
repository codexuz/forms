import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { plugin, defaultConfig } from '@formkit/vue'
import { genesisIcons } from '@formkit/icons'

import App from './App.vue'
import router from './router'
import '@/main.css'
const app = createApp(App)
import '@formkit/themes/genesis'

app.use(createPinia())
app.use(router)
app.use(plugin, defaultConfig({
    icons: { ...genesisIcons },
}))
app.mount('#app')
