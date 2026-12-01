import React, { useEffect, useState } from 'react';
// import {setCookie} from 'utils/storage';
import PropTypes from 'prop-types';
import * as loginAction from 'store/actions/login';
import { Tabs, Tooltip } from 'antd';
import { ProForm, ProFormCheckbox, ProFormSelect, ProFormText } from '@ant-design/pro-components';
import { UserOutlined, LockOutlined, GithubOutlined } from '@ant-design/icons';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import { setCookie, getCookie } from 'utils/storage';
import { setToken } from 'utils/request';
import { head } from 'utils/head';
import { useNavigate } from 'react-router';
import { useTranslation } from 'react-i18next';
import * as commonAction from 'store/actions/common';
const Login = (props) => {
  const [zindex, setZindex] = useState({});
  const { t } = useTranslation();
  let navigate = useNavigate();
  const [type, setType] = useState('account');
  //跳转路由
  const handleGoNav = (e, params = {}) => {
    navigate(e, params);
  };
  useEffect(() => {
    if (getCookie('token')) {
      handleGoNav('/');
    }
    setTimeout(() => {
      setZindex({
        zIndex: '9999'
      });
    }, 1500);
  }, []);
  const onFinish = async (values) => {
    try {
      const session = await props.loginFunc.loginUser({ ...values, loginType: type });
      setCookie('token', session?.token);
      setCookie('refreshToken', session?.refreshToken);
      setToken(session?.token);
      await props.commonFunc.fetchUserInfo();
      handleGoNav('/');
      return true;
    } catch {
      return false;
    }
  };
  return (
    <div className="login-content" style={zindex}>
      {head(t('common.login'))}
      <div className="header">
        <div className="logo">
          <a href="https://www.keep-wan.me" target="_blank" />
        </div>
        <div className="title">
          {t('ui.wchat-administration')}
        </div>
      </div>
      <div className="content">
        <Tabs activeKey={type} onChange={setType} centered items={[{ label: t('common.account.password'), key: 'account' }, { label: t('common.phone.login'), key: 'mobile' }, { label: t('common.email.password'), key: 'email' }]} />
        <ProForm
          name="login"
          className="login-form"
          initialValues={{ remember: true, tenancyId: '1' }}
          onFinish={onFinish}
          submitter={{
            resetButtonProps: false,
            searchConfig: { submitText: t('common.login') },
            submitButtonProps: { className: 'login-form-button', htmlType: 'submit', preventDefault: true },
          }}
        >
          <ProFormSelect
            name="tenancyId"
            rules={[{ required: true, message: t('ui.select-a-tenant-to-sign-in') }]}
            placeholder={t('ui.select-a-tenant-to-sign-in.field')}
            options={(props.tenancyList || []).map(({ id, name }) => ({ value: id, label: name }))}
          />
          {type === 'account' && (
            <ProFormText
              name="username"
              rules={[{ required: true, message: t('ui.enter-your-username') }]}
              fieldProps={{ prefix: <UserOutlined className="site-form-item-icon" /> }}
              placeholder={t('account.username')}
            />
          )}
          {type === 'mobile' && (
            <ProFormText
              name="username"
              rules={[
                { pattern: /^1[0-9]{10}$/, message: t('ui.enter-a-valid-phone-number') },
                { required: true, message: t('ui.enter-your-phone-number') },
              ]}
              fieldProps={{ type: 'number', prefix: <UserOutlined className="site-form-item-icon" /> }}
              placeholder={t('ui.phone-number')}
            />
          )}
          {type === 'email' && (
            <ProFormText
              name="username"
              rules={[
                { type: 'email', message: t('ui.enter-a-valid-email-address') },
                { required: true, message: t('ui.enter-your-email-address') },
              ]}
              fieldProps={{ prefix: <UserOutlined className="site-form-item-icon" /> }}
              placeholder={t('ui.email-address')}
            />
          )}
          <ProFormText.Password
            name="password"
            rules={[{ required: true, message: t('ui.enter-your-password') }]}
            fieldProps={{ prefix: <LockOutlined className="site-form-item-icon" />, visibilityToggle: false }}
            placeholder={t('ui.account-password')}
          />
          <ProFormCheckbox name="remember">{t('common.remember.me')}</ProFormCheckbox>
        </ProForm>
        <div className="footer">
          <Tooltip title={t('ui.github-url')}>
            <a title="github" target="_blank" href="https://github.com/whevether/asf"><GithubOutlined /></a>
          </Tooltip>
        </div>
      </div>
    </div>
  );
};
Login.propTypes = {
  tenancyList: PropTypes.arrayOf(Object),
  loginFunc: PropTypes.object,
  commonFunc: PropTypes.object
};
const mapStateToProps = (state) => {
  return {
    tenancyList: state.common.tenancyList
  };
};
const mapDispatchToProps = (dispatch) => {
  return {
    loginFunc: bindActionCreators(loginAction, dispatch),
    commonFunc: bindActionCreators(commonAction,dispatch)
  };
};
export default connect(mapStateToProps, mapDispatchToProps)(Login);