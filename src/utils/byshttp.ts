import axios from 'axios';
import { showLoading , closeLoading} from './common.js'

//博雅思请求预约办税
const bysinstance = axios.create({
    baseURL: '/bys', // 设置基础的 API 地址
    timeout: 60000, // 设置请求超时时间
});

// 请求拦截器
bysinstance.interceptors.request.use(
    (config : any) => {
        showLoading();
        // 可以在这里添加请求头信息，比如添加 Authorization 等
        // const token: any = JSON.parse(localStorage.getItem('userInfo'))?.token!;// 从本地存储获取token，这里只是示例，可以从其他地方获取
        // 测试
        // let tempUserInfo = localStorage.getItem('userInfo');
        // let tokenValue: any = null;
        // if (tempUserInfo) {
        //   const userInfo = JSON.parse(tempUserInfo);
        //   if (userInfo && userInfo.token) {
        //     tokenValue = userInfo.token;
        //   } else {
        //     // 处理没有 token 的情况
        //     tokenValue = '';
        //   }
        // }
        // 生产
        let tempUserInfo = getAccessTokenFromCookie() != null ? getAccessTokenFromCookie() : getZwAccessTokenFromCookie();
        let tokenValue: any = null;
        if (tempUserInfo) {
          const userInfo = tempUserInfo;
          if (userInfo) {
            tokenValue = userInfo;
          } else {
            // 处理没有 token 的情况
            tokenValue = '';
          }
        }
        const token = tokenValue;
        if(token){
            config.headers['token'] = token || "";
        }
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
bysinstance.interceptors.response.use(
    (response : any) => {
        closeLoading();
        return response.data;
    },
    (error : any) => {
        // 可以在这里统一处理错误响应
        return Promise.reject(error);
    }
);

 //获取cookie
  const getAccessTokenFromCookie = () => {
    var name = "tpass_app_token=";
    var decodedCookie = decodeURIComponent(document.cookie);
    var ca = decodedCookie.split(';');
    for(var i = 0; i <ca.length; i++) {
       var c = ca[i];
       while (c.charAt(0) === ' ') {
          c = c.substring(1);
       }
       if (c.indexOf(name) === 0) {
          return c.substring(name.length, c.length);
       }
    }
    return null;
}

const getZwAccessTokenFromCookie = () => {
    var name = "tpass_gov_token=";//政务tpass_gov_token
    var decodedCookie = decodeURIComponent(document.cookie);
    var ca = decodedCookie.split(';');
    for(var i = 0; i <ca.length; i++) {
       var c = ca[i];
       while (c.charAt(0) === ' ') {
          c = c.substring(1);
       }
       if (c.indexOf(name) === 0) {
          return c.substring(name.length, c.length);
       }
    }
    return null;
}

const httpRequestb = {
    get(url: string, params?: any) {
        return bysinstance.get(url, { params });
    },
    post(url: string, data?: any) {
        return bysinstance.post(url, data);
    },
    put(url: string, data?: any) {
        return bysinstance.put(url, data);
    },
    delete(url: string) {
        return bysinstance.delete(url);
    },
};

export default httpRequestb;