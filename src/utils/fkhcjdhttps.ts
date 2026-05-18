import axios from 'axios';
import { showLoading , closeLoading} from './common.js'

//博雅思请求预约办税
const fkhcjdinstance = axios.create({
    baseURL: '/fkhcjd', // 设置基础的 API 地址
    timeout: 60000, // 设置请求超时时间
});

// 请求拦截器
fkhcjdinstance.interceptors.request.use(
    (config : any) => {
        showLoading();
        
         // 设置特定请求头
         config.headers['X-Requested-With'] = 'XMLHttpRequest';
         config.headers['Content-Type'] = 'application/x-www-form-urlencoded;charset=utf-8';
        return config;
    },
    (error : any) => {
        return Promise.reject(error);
    }
);

// 响应拦截器
fkhcjdinstance.interceptors.response.use(
    (response : any) => {
        closeLoading();
        return response.data;
    },
    (error : any) => {
        // 可以在这里统一处理错误响应
        return Promise.reject(error);
    }
);

const fkhcjdhttpRequestb = {
    get(url: string, params?: any) {
        return fkhcjdinstance.get(url, { params });
    },
    post(url: string, data?: any) {
        return fkhcjdinstance.post(url, data);
    },
    put(url: string, data?: any) {
        return fkhcjdinstance.put(url, data);
    },
    delete(url: string) {
        return fkhcjdinstance.delete(url);
    },
};

export default fkhcjdhttpRequestb;