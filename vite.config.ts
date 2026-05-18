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
  build:{
    assetsDir:'hbsw',
    target: 'es2015', // 兼容旧浏览器
   },
  server: {
    proxy: {
        '/vit': {
            target: 'https://m-etax.hubei.chinatax.gov.cn/webroot/entranceservice/app/jcservice.s',//生产
            // target:'https://m-etax.hubei.chinatax.gov.cn/webroot/entranceservice/app/service.s',//本地 
            changeOrigin: true,
            rewrite: (path : any) => path.replace(/^\/vit/, ''),
        },
        '/bys': {
            target:"https://etax.hubei.chinatax.gov.cn/webroot/itbysQuery.json?encrypt=Y",//本地 
            changeOrigin: true,
            rewrite: (path : any) => path.replace(/^\/bys/, ''),
        },
        '/css': {
          // target: 'https://m-etax.hubei.chinatax.gov.cn:7901/zyy-ydd/api',//生产
          target: 'https://m-etax.hubei.chinatax.gov.cn:7801/zyy-ydd/api', //预生产
          // target: 'http://localhost:5173/api', // 开发
          changeOrigin: true,
          rewrite: (path: any) => path.replace(/^\/css/, ''),
      },
        '/fkhcjd': {
          target: 'https://m-etax.hubei.chinatax.gov.cn:6443/fkhcjd', //预生产
          changeOrigin: true,
          rewrite: (path: any) => path.replace(/^\/fkhcjd/, ''),
      },
    },
},
})
