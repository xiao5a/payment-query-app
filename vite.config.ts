import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
        '@': path.resolve(__dirname,'./src')
    }
  },
  server: {
    proxy: {
        '/vit': {
            target: 'https://m-etax.hubei.chinatax.gov.cn/webroot/entranceservice/app/service.s',
            changeOrigin: true,
            rewrite: (path : any) => path.replace(/^\/vit/, ''),
        },
    },
},
})
