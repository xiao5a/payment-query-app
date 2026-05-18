import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router';
import TDesign from 'tdesign-mobile-vue';
import $css_axios from "./utils/css-http.ts";
import VConsole from 'vconsole'

// 引入组件库的少量全局样式变量
import 'tdesign-mobile-vue/es/style/index.css';

// @ts-ignore
import yata from '@aurora/yata'

 const xwcjUrl = "/fds/burial/xwcj_nsr.json";
 const tgcUrl = "/fds/rsapublickey/ssologintgc/get";
 yata.init(
    "2efc565f",// appid，由架构组根据工程给出
    "HBSW-APP",// appname
    {
      xwcjUrl,
      tgcUrl
    },
    {
      allow_pv:true,
      debug:false
    }
  );

const vConsole = new VConsole();

const app = createApp(App);
app.config.globalProperties.$css_axios = $css_axios;
app.config.globalProperties.$vConsole = vConsole; // 挂载到全局
app.use(router).use(TDesign);
app.mount('#app');
