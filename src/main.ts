import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router';
import TDesign from 'tdesign-mobile-vue';
import $css_axios from "./utils/css-http.ts";

// 引入组件库的少量全局样式变量
import 'tdesign-mobile-vue/es/style/index.css';

const app = createApp(App);
app.config.globalProperties.$css_axios = $css_axios;
app.use(router).use(TDesign);
app.mount('#app');
