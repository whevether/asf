import { useTranslation } from 'react-i18next';
import { Button } from 'antd';
import React from 'react';
import { Link } from 'react-router';
import {head} from 'utils/head';
const Error401 = ()=>{
  const { t } = useTranslation();
  return (
    <div className="error-403">
      {head(t('ui.access-denied-403'))}
      <img src="/assets/403.svg" style={{width: '100%',height:'100%'}}/>
      <span style={{marginTop:'15px'}}>{t('ui.you-do-not-have-access-to-this-page')}</span>
      <Link to="/" replace style={{marginTop:'15px'}}><Button type="primary">{t('ui.back')}</Button></Link>
    </div>
  );
};
export default Error401;