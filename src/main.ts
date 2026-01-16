import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './app/App.vue'
import { vuetify } from './app/providers/vuetify'
import '@/app/styles/index.css'

createApp(App)
    .use(createPinia())
    .use(vuetify)
    .mount('#app')