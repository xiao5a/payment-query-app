import {Toast} from 'tdesign-mobile-vue';
import {v4 as uuidv4} from 'uuid';


/**
 * 判断是否为空 null
 * @param obj
 * @returns {boolean}
 */
function isNull(obj: any) {
    return !checkObjValue(obj);
}

function getUUID() {
    let uuid = uuidv4();
    //旧浏览器没有replaceAll方法
    return uuid.replace("-", "").replace("-", "").replace("-", "").replace("-", "").toUpperCase();
}

const getCookie = (cookieName: string): any => {
    let cookieArray = document.cookie.split(';');
    let cookies: any[] = [];
    cookieArray.forEach(cookie => {
        if (cookie.length > 0) {
            const [key, value] = cookie.split('=');
            cookies[key.trim()] = value.trim();
        }
    });
    return cookies[cookieName];
}


function isNotNull(obj: any) {
    return checkObjValue(obj);
}

function null2zero(obj: any) {
    return isNull(obj) ? 0 : obj;
}

function checkObjValue(value: any) {
    return !(value === null || value === "" || typeof (value) === undefined || value === "undefined" || value === "null" || value === undefined || 0 === value.length);
}

function getFileSuffixName(file: any) {
    let fileName = file.name;
    return fileName.substring(fileName.lastIndexOf('.') + 1);
}

function successToast(message: string) {
    Toast({
        theme: 'success',
        direction: 'column',
        message: message,
    });
}

function errToast(message: string) {
    Toast({
        theme: 'error',
        direction: 'column',
        message: message,
    });
}

function toast(message: string) {
    Toast(message);
}

function showLoading(duration?: number) {
    if (!duration) {
        duration = 2000;
    }
    Toast({
        theme: 'loading',
        direction: 'column',
        duration: duration,
        message: '加载中 ... ',
        preventScrollThrough: true,
        showOverlay: true,
    });
}

function clearToast() {
    Toast.clear();
}

function closeLoading() {
    Toast.clear();
}

function showLess(inWord: string, length: number) {
    if (isNull(length)) length = 20;
    return inWord.substring(0, length) + '...';
}

function isChineseAndLetters(str: string): boolean {
    return /^[a-zA-Z\u4e00-\u9fa5]+$/.test(str);
}
function isNumeric(str: string): boolean {
    return /^\d+$/.test(str);
}

export default {
    checkObjValue,
    getFileSuffixName,
    isNull,
    isNotNull,
    null2zero,
    successToast,
    errToast,
    showLoading,
    closeLoading,
    clearToast,
    toast,
    alert,
    getUUID,
    getCookie,
    showLess,
    isChineseAndLetters,
    isNumeric
}
