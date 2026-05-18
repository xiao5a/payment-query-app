import { sm4Util  } from './sm4.js';
import httpRequest from '../utils/http';
import {Toast} from 'tdesign-mobile-vue';

function getuuid(len, radix) {
    if (len == null) {
        len = 32;

    }
    if (radix == null) radix = 16;
    var chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'.split('');
    var uuid = [],
        i;
    radix = radix || chars.length;

    if (len) {
        // Compact form
        for (i = 0; i < len; i++) uuid[i] = chars[0 | Math.random() * radix];
    } else {
        // rfc4122, version 4 form
        var r;

        // rfc4122 requires these characters
        uuid[8] = uuid[13] = uuid[18] = uuid[23] = '-';
        uuid[14] = '4';

        // Fill in random data.  At i==19 set the high bits of clock sequence as
        // per rfc4122, sec. 4.1.5
        for (i = 0; i < 36; i++) {
            if (!uuid[i]) {
                r = 0 | Math.random() * 16;
                uuid[i] = chars[(i == 19) ? (r & 0x3) | 0x8 : r];
            }
        }
    }

    return uuid.join('');
}

Date.prototype.format = function(fmt) {
    var o = {
        "M+": this.getMonth() + 1, //月份
        "d+": this.getDate(), //日
        "h+": this.getHours(), //小时
        "m+": this.getMinutes(), //分
        "s+": this.getSeconds(), //秒
        "q+": Math.floor((this.getMonth() + 3) / 3), //季度
        "S": this.getMilliseconds() //毫秒
    };
    if (/(y+)/.test(fmt)) {
        fmt = fmt.replace(RegExp.$1, (this.getFullYear() + "").substr(4 - RegExp.$1.length));
    }
    for (var k in o) {
        if (new RegExp("(" + k + ")").test(fmt)) {
            fmt = fmt.replace(RegExp.$1, (RegExp.$1.length == 1) ? (o[k]) : (("00" + o[k]).substr(("" + o[k]).length)));
        }
    }
    return fmt;
}

export function getReqInfo(tran_id, taxML) {
    var reqInfo = {
        "head": {
            "tran_id": tran_id,
            "channel_id": "HBSW.NFWB.DZSWJ",
            "tran_seq": getuuid(),
            "tran_date": new Date().format('yyyyMMdd'),
            "tran_time": parseInt(new Date().getTime() / 10000),
            "expand": [{
                    "name": "identityType",
                    "value": "Hbswwb#476"
                },
                {
                    "name": "sjry",
                    "value": "mobile2024"
                },
                {
                    "name": "sjjg",
                    "value": "14200000000"
                },
                {
                    "name": "lrry",
                    "value": "DZSWJ2022024"
                }
            ]
        },
        "body": taxML
    };
    return reqInfo;
}

export function getCookie(name) {
    var cookieValue = null;
    if (document.cookie && document.cookie!== '') {
        var cookies = document.cookie.split(';');
        for (var i = 0; i < cookies.length; i++) {
            var cookie = cookies[i].trim();
            // 判断是否是目标 Cookie 名称
            if (cookie.substring(0, name.length + 1) === (name + '=')) {
                cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                break;
            }
        }
    }
    return cookieValue;
}

//获取cookie
const getAccessTokenFromCookie = () => {
    var name = "tpass_app_token=";//新电局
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

//获取token
export const getToken = async () => {
  var accessToken = getAccessTokenFromCookie() != null ? getAccessTokenFromCookie() : getZwAccessTokenFromCookie();
  console.log("accessToken",accessToken)
   var data = getReqInfo("HB.QT.TYSFGL.DZSWJKX.CSHCHECK",{"access_token":accessToken});
   const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));

  const dataval = {
    json:decryptedData,
    a:"138589469db65ee29e1acb7a8c43087f"
  }
  const res = await httpRequest.post('', dataval);
  var resData = JSON.parse(sm4Util.decryptData_ECB(res));
  console.log(JSON.stringify(resData))
  if (resData.head.rtn_msg.Code === "000") {
    resData.body.ok = "Y";
    return resData.body;
  } else {
    let obj = {
        ok:"N",
        code : resData.head.rtn_msg.Code,
        msg : resData.head.rtn_msg.Message
    }
    return obj;
  }
}

export const showLoading = (duration) => {
    // if (!duration) {
    //     duration = 2000;
    // }
    Toast({
        theme: 'loading',
        direction: 'column',
        // duration: duration,
        message: '加载中 ... ',
        preventScrollThrough: true,
        showOverlay: true,
    });
}

export const closeLoading = () => {
    Toast.clear();
}