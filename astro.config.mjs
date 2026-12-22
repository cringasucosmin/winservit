import { defineConfig } from 'astro/config'
import { SITE } from './src/config.js'

export default defineConfig({
  site: SITE,
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
})
