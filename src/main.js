import { createApp } from 'vue'
import { createPinia } from 'pinia'
// pinia持久化插件
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'

import App from './App.vue'

const pinia = createPinia() //创建pinia实例

createApp(App).use(pinia.use(piniaPluginPersistedstate)).mount('#app')
