import axios from 'axios';
import { removeCookie } from 'utils/storage';
import { notification } from 'antd';
import * as types from 'constants/types';
import { aesEncrypt, aesDecrypt, isAesEnabled } from 'utils/aes';
import i18n from 'utils/i18n';

// Webpack 通过 DefinePlugin 注入 __VITE_APP_API_BASE_URL__；Vite 从 .env 注入 import.meta.env.VITE_APP_API_BASE_URL
const apiBaseURL =
  (typeof __VITE_APP_API_BASE_URL__ !== "undefined" ? __VITE_APP_API_BASE_URL__ : "") ||
  (typeof import.meta !== "undefined" && import.meta.env?.VITE_APP_API_BASE_URL) ||
  "/api";

export const axiosInstance = axios.create({
  baseURL: apiBaseURL,
  timeout: 15000
});

const navigateToLogin = () => {
  import('router/routes').then(({ router }) => router.navigate('/login'));
};

//设置 token api 请求头
export const setToken = (token) => {
  if (token) {
    axiosInstance.defaults.headers.common.Authorization = `Bearer ${token}`;
  } else {
    // 退出登录时彻底移除请求头，避免残留 "Bearer " 空值
    delete axiosInstance.defaults.headers.common.Authorization;
  }
};

/** 将 params 对象序列化为 query 字符串（不含前导 ?） */
function paramsToQuery(params) {
  const search = new URLSearchParams();
  Object.keys(params || {}).forEach((k) => {
    const v = params[k];
    if (v !== undefined && v !== null && v !== '') search.set(k, String(v));
  });
  const s = search.toString();
  return s ? `?${s}` : '';
}

export const request = (store) => {
  let pendingCount = 0;

  axiosInstance.interceptors.request.use((config) => {
    const language = i18n.resolvedLanguage || i18n.language || 'cn';
    config.headers['Accept-Language'] = ({ cn: 'zh-CN', en: 'en-US' })[language] || language;
    pendingCount += 1;
    if (pendingCount === 1) {
      store.dispatch({
        type: types.LOAD,
        payload: true
      });
    }

    // 统一 AES 加密请求：data / params（与后端 ECB + PKCS7 约定一致）
    if (isAesEnabled()) {
      // GET：加密 query，以 params 参数传递
      if (config.params && Object.keys(config.params).length > 0) {
        const queryStr = paramsToQuery(config.params);
        const encrypted = aesEncrypt(queryStr);
        config.params = { params: encrypted };
      }
      // POST/PUT/PATCH body：加密后放在 data 字段（排除 FormData/文件上传）
      if (config.data != null && typeof FormData !== 'undefined' && !(config.data instanceof FormData)) {
        const raw = typeof config.data === 'string' ? config.data : JSON.stringify(config.data);
        const encrypted = aesEncrypt(raw);
        config.data = JSON.stringify({ data: encrypted });
        if (!config.headers['Content-Type']) config.headers['Content-Type'] = 'application/json';
      }
    }

    return config;
  }, (error) => {
    pendingCount = Math.max(0, pendingCount - 1);
    if (pendingCount === 0) {
      store.dispatch({
        type: types.LOAD,
        payload: false
      });
    }
    return Promise.reject(error);
  });
  axiosInstance.interceptors.response.use((response) => {
    // 统一 AES 解密响应体（后端返回 Base64 密文）
    if (isAesEnabled() && typeof response?.data === 'string' && response.data) {
      try {
        const decrypted = aesDecrypt(response.data);
        if (decrypted) response.data = JSON.parse(decrypted);
      } catch {
        // 解密或解析失败则保持原 response.data
      }
    }

    const clearLoad = () => {
      pendingCount = Math.max(0, pendingCount - 1);
      if (pendingCount === 0) {
        store.dispatch({ type: types.LOAD, payload: false });
      }
    };

    if (response.status === 200 && response?.data?.status === 200) {
      clearLoad();
      return response?.data;
    } else {
      clearLoad();
      notification['error']({
        message: response?.data?.message
      });
      return Promise.reject(response?.data);
    }
  }, (err) => {
    const { response } = err;
    // 错误响应也可能是 AES 加密的
    if (response?.data && isAesEnabled() && typeof response.data === 'string') {
      try {
        const decrypted = aesDecrypt(response.data);
        if (decrypted) response.data = JSON.parse(decrypted);
      } catch { /* ignore */ }
    }
    // 403 是权限不足，不代表登录失效：只提示，不登出
    if (response?.status === 403) {
      notification['error']({
        message: i18n.t('ui.system-notice'),
        description: response?.data?.message || i18n.t('ui.you-do-not-have-permission-to-perform-this-action')
      });
    }
    if (response?.status === 401) {
      notification['error']({
        message: i18n.t('ui.system-notice'),
        description: i18n.t('ui.sign-in-again')
      });
      removeCookie(['token', 'refreshToken']);
      setToken('');
      store.dispatch({
        type: types.FETCH_USER_DATA,
        payload: null
      });
      navigateToLogin();
    }
    if ([400].indexOf(response?.status) > -1) {
      notification['error']({
        message: i18n.t('ui.request-error'),
        description:
          response?.data.message
      });
    }
    if ([500].indexOf(response?.status) > -1) {
      notification['error']({
        message: i18n.t('ui.request-error'),
        description:
          i18n.t('ui.server-error')
      });
    }
    if ([404].indexOf(response?.status) > -1) {
      notification['error']({
        message: i18n.t('ui.request-error'),
        description: i18n.t('ui.endpoint-not-found')
      });
    }
    pendingCount = Math.max(0, pendingCount - 1);
    if (pendingCount === 0) {
      store.dispatch({ type: types.LOAD, payload: false });
    }
    return Promise.reject(err);
  });
};