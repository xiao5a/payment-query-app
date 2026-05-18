import axios from 'axios';
import { sm4Util  } from './sm4.js';
import { default as SMGNativeJS } from './gt4native.js'
import { showLoading , closeLoading} from './common.js'
import { Toast } from 'tdesign-mobile-vue';

const instance = axios.create({
    baseURL: '/vit', // 设置基础的 API 地址
    timeout: 60000, // 设置请求超时时间
});

// 请求拦截器
instance.interceptors.request.use(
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
        config.headers['deviceInfo'] = "pre";//预生产"pre"，生产"prod"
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
instance.interceptors.response.use(
    (response : any) => {
        closeLoading();
        return response.data;
    },
    (error : any) => {
        // 可以在这里统一处理错误响应
        Toast("请求异常，请稍后重试!")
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

//获取环境信息
const gethj = async () => {
    let routePath = 'gt4://taxapp/commonBiz/getEnvironment'
    try {
        const result = await callNativeRouterAndGetResult(routePath);
        alert(result)
        return result;  // 返回从nativeRouter回调中获取到的result值
    } catch (error) {
        console.error("调用nativeRouter出现错误:", error);
        return null;  // 可以根据具体需求返回合适的值，这里示例返回null表示出现错误情况
    }
}

async function callNativeRouterAndGetResult(routePath:any) {
    return new Promise((resolve, reject) => {
        SMGNativeJS.commonuseTypes.nativeRouter(routePath, {}, (type:any, result:any, error:any) => {
            if (error) {
                // 如果出现错误，拒绝Promise并传递错误信息
                reject(error);
            } else {
                // 如果没有错误，将result作为成功的结果进行resolve
                resolve(result);
            }
        });
    });
}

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