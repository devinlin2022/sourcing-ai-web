import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath, URL } from 'node:url'

// GitHub Pages 的项目站点部署在 https://<user>.github.io/<repo>/ 子路径下。
// BASE_PATH 由 workflow 自动注入为 /<仓库名>/，本地开发默认 /sourcing-ai/。
const BASE_PATH = process.env.BASE_PATH || '/sourcing-ai/'

export default defineConfig({
  base: BASE_PATH,
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
})
