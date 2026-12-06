import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// base: './' 让打包后的资源用相对路径，
// 这样部署到 https://<用户名>.github.io/week7-web/ 这种子路径下也不会白屏。
export default defineConfig({
  base: './',
  plugins: [vue()],
})
