import { useTranslation } from 'react-i18next';
import React from 'react';
import PropTypes from 'prop-types';
import { Spin } from 'antd';

/** 全屏居中 loading 遮罩，与请求 loading 同一位置、同一样式 */
const overlayStyle = {
  position: 'fixed',
  inset: 0,
  zIndex: 10000,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: 'rgba(255, 255, 255, 0.45)',
  pointerEvents: 'auto',
};

export default function LoadingOverlay({ description }) {
  const { t, i18n } = useTranslation();
  const label = description ?? (i18n.exists('ui.loading') ? t('ui.loading') : undefined);
  return (
    <div style={overlayStyle} aria-hidden="true">
      <Spin size="large" description={label} />
    </div>
  );
}
LoadingOverlay.propTypes = {
  description: PropTypes.string,
};
