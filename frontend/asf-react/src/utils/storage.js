import i18n from './i18n.js';
import Cookies from 'js-cookie';
import {notification} from 'antd';
import dayjs from 'dayjs';
/*
获取/设置cookie/移除coolkie
*/
export const getCookie = (name)=>{
  try{
    if (typeof name === 'string') {
      return Cookies.get(name);
    }
  }catch(err){
    notification.open({
      message: i18n.t('ui.could-not-read-cookie'),
      description:
        err
    });
  }
};
//设置cookie
export const setCookie = (name, value, domain)=>{
  try{
    if(typeof name === 'string' && value){
      return Cookies.set(name,value,{path: '/', domain: domain});
    }
  }catch(err){
    notification.open({
      message: i18n.t('ui.could-not-set-cookie'),
      description:
        err
    });
  }
};
// 移除 cookie
export const removeCookie = (arr, domain)=>{
  try{
    if (Array.isArray(arr)) {
      for(let value of arr){
        Cookies.remove(value,{domain: domain});
      }
    }
  }catch(err){
    notification.open({
      message: i18n.t('ui.could-not-delete-cookie'),
      description:
        err
    });
  }
};
// 时间戳转时间
export const timeToDate = (date,params) => {
  return dayjs.unix(date).format(params);
};