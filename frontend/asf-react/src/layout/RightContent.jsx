import React, { useEffect, useState } from 'react';
import { App, Avatar, Dropdown, Tooltip } from 'antd';
import { removeCookie } from 'utils/storage';
import { axiosInstance, setToken } from 'utils/request';
import { useNavigate } from 'react-router';
import { setUserData } from 'store/reducers/common.js';
import {
  LogoutOutlined,
  GlobalOutlined,
  UserOutlined,
  FullscreenOutlined,
  FullscreenExitOutlined,
  SunOutlined,
  MoonOutlined,
} from '@ant-design/icons';
import { useDispatch, useSelector } from 'react-redux';
import * as commonAction from 'store/actions/common';
import { useTranslation } from 'react-i18next';
import screenfull from 'screenfull';
import PropTypes from 'prop-types';

const UI_LANGUAGES = [
  { code: 'cn', labelKey: 'ui.language.chinese' },
  { code: 'en', labelKey: 'ui.language.english' },
];

export default function RightContent({ userinfo }) {
  const navigate = useNavigate();
  const { i18n, t } = useTranslation();
  const { message } = App.useApp();
  const dispatch = useDispatch();
  const theme = useSelector((state) => state?.common?.theme) || 'light';
  const [full, setFull] = useState(Boolean(screenfull.isFullscreen));

  useEffect(() => {
    if (!screenfull.isEnabled) return undefined;

    const updateFullscreen = () => setFull(screenfull.isFullscreen);
    screenfull.on('change', updateFullscreen);
    updateFullscreen();
    return () => screenfull.off('change', updateFullscreen);
  }, []);
  const activeLanguage = UI_LANGUAGES.find(({ code }) => code === i18n.language) || UI_LANGUAGES[0];

  const onToggleTheme = () => dispatch(commonAction.setTheme(theme === 'light' ? 'dark' : 'light'));

  const handleGoNav = (path, params = {}) => navigate(path, params);

  const onLogout = async () => {
    try {
      // 通知后端注销；失败也继续本地退出
      await axiosInstance.post('/asf/authorise/logout');
    } catch {
      // ignore
    }
    setToken('');
    removeCookie(['token', 'refreshToken']);
    dispatch(setUserData(null));
    handleGoNav('/login');
  };

  const onScreenfull = async () => {
    try {
      if (!screenfull.isEnabled) throw new Error();
      await screenfull.toggle();
    } catch {
      message.error({ content: t('common.browserNotSupport') });
    }
  };

  const onChangeLanguage = (code) => i18n.changeLanguage(code);

  const userMenuItems = [
    {
      key: 'center',
      icon: <UserOutlined />,
      label: (
        <span onClick={() => handleGoNav('/user/center')}>
          {t('common.user.center')}
        </span>
      ),
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: <span onClick={onLogout}>{t('common.logout')}</span>,
    },
  ];

  const langMenuItems = UI_LANGUAGES.map((item) => ({
    key: item.code,
    icon: <GlobalOutlined />,
    label: (
      <span onClick={() => onChangeLanguage(item.code)}>
        {t(item.labelKey)}
      </span>
    ),
  }));

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      <Tooltip title={theme === 'light' ? t('ui.switch-to-dark-mode') : t('ui.switch-to-light-mode')}>
        <span onClick={onToggleTheme} style={{ cursor: 'pointer' }}>
          {theme === 'light' ? <MoonOutlined /> : <SunOutlined />}
        </span>
      </Tooltip>
      <Dropdown menu={{ items: langMenuItems }} placement="bottomRight">
        <span style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}>
          <GlobalOutlined />
          {t(activeLanguage.labelKey)}
        </span>
      </Dropdown>
      <Dropdown menu={{ items: userMenuItems }} placement="bottomRight">
        <span style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8 }}>
          <Avatar src={userinfo?.avatar ? decodeURIComponent(userinfo.avatar) : undefined} icon={!userinfo?.avatar && <UserOutlined />} />
          <span>{userinfo?.username}</span>
        </span>
      </Dropdown>
      <Tooltip title={full ? (t('common.exitFullscreen')) : (t('common.fullscreen'))}>
        <span onClick={onScreenfull} style={{ cursor: 'pointer' }}>
          {full ? <FullscreenExitOutlined /> : <FullscreenOutlined />}
        </span>
      </Tooltip>
    </div>
  );
}

RightContent.propTypes = {
  userinfo: PropTypes.object,
};
