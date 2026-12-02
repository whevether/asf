import React, { useEffect, useLayoutEffect } from 'react';
import { App, ConfigProvider, theme as antdTheme } from 'antd';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import zhCN from 'antd/locale/zh_CN';
import enUS from 'antd/locale/en_US';
import dayjs from 'dayjs';
import 'dayjs/locale/zh-cn';
import 'dayjs/locale/en';
import { setTheme } from 'store/actions/common';

import { bindNotificationApi } from 'utils/notifications.js';

function NotificationBridge() {
  const { notification } = App.useApp();
  useLayoutEffect(() => bindNotificationApi(notification), [notification]);
  return null;
}

const THEME_STORAGE_KEY = 'app_theme';

export default function AppThemeProvider({ children }) {
  const dispatch = useDispatch();
  const { i18n } = useTranslation();
  const theme = useSelector((state) => state?.common?.theme) || 'light';
  const isEnglish = i18n.language?.toLowerCase() === 'en';

  useEffect(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'light' || saved === 'dark') {
        dispatch(setTheme(saved));
      }
    } catch { /* ignore */ }
  }, [dispatch]);

  useEffect(() => {
    dayjs.locale(isEnglish ? 'en' : 'zh-cn');
    document.documentElement.lang = isEnglish ? 'en' : 'zh-CN';
  }, [isEnglish]);

  const algorithm = theme === 'dark' ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm;

  return (
    <ConfigProvider
      locale={isEnglish ? enUS : zhCN}
      theme={{
        algorithm,
      }}
    >
      <App style={{ height: '100%' }}>
        <NotificationBridge />
        {children}
      </App>
    </ConfigProvider>
  );
}
