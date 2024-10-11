import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router';
import TDesign from 'tdesign-mobile-vue';

const app = createApp(App);
app.use(router).use(TDesign);
app.mount('#app');
