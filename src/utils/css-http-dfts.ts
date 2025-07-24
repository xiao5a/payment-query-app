import axios from 'axios';
import cssApp from './css-app';

const instance = axios.create({
    baseURL: '/dfts',
    timeout: 60000, // 设置请求超时时间
});

// 请求拦截器
instance.interceptors.request.use(
    (config) => {
        const accessToken = cssApp.getCookie('tpass_app_token');
        if (accessToken) {
            config.headers.accToken = accessToken;
        }
        config.headers['X-Requested-With'] = 'XMLHttpRequest';
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// 响应拦截器
instance.interceptors.response.use(
    (response) => {
        return response.data;
    },
    (error) => {
        // 可以在这里统一处理错误响应
        return Promise.reject(error);
    }
);

const httpRequest = {
    get(url: string, params?: any) {
        return instance.get(url, {params});
    },
    post(url: string, data?: any) {
        return instance.post(url, data);
    },
    put(url: string, data?: any) {
        return instance.put(url, data);
    },
    delete(url: string) {
        return instance.delete(url);
    },
};

export default httpRequest;