import axios from 'axios';

const instance = axios.create({
    baseURL: '/vit', // 设置基础的 API 地址
    timeout: 60000, // 设置请求超时时间
});

// 请求拦截器
instance.interceptors.request.use(
    (config) => {
        // 可以在这里添加请求头信息，比如添加 Authorization 等
        const token = localStorage.getItem('token');// 从本地存储获取token，这里只是示例，可以从其他地方获取
        if(token){
            config.headers.token = token;
        }
         // 设置特定请求头
         config.headers['X-Requested-With'] = 'XMLHttpRequest';
         config.headers['Content-Type'] = 'application/x-www-form-urlencoded;charset=utf-8';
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
        return instance.get(url, { params });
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