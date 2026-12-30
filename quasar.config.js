// https://v2.quasar.dev/quasar-cli-vite/quasar-config-file
import { defineConfig } from '#q-app'

export default defineConfig(() => ({
  css: ['app.css'],

  extras: [
    'roboto-font',
    'material-icons'
  ],

  build: {
    vueOptionsAPI: true, // pages use it; off by default in app-vite

    vueRouterMode: 'hash' // available values: 'hash', 'history'
  },

  devServer: {
    port: 8080,
    open: true // opens browser window automatically
  },

  framework: {
    iconSet: 'material-icons',
    lang: 'en-US',
    plugins: ['Notify']
  }
}))
