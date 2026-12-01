import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { Outlet } from 'react-router';
import { bindActionCreators } from 'redux';
import * as commonAction from 'store/actions/common';
import { initI18n } from 'utils/i18n';
import LoadingOverlay from 'components/LoadingOverlay';
//总布局
const RootLayout = (props) => {
  const [translationsReady, setTranslationsReady] = useState(false);
  useEffect(() => {
    if (props?.common?.countryList?.length === 0) {
      props?.getCountryList();
    }
    props?.getTranslatetList()
      .then((res) => initI18n(res))
      .catch(() => {})
      .finally(() => setTranslationsReady(true));
    //当没有租户列表就获取租户列表
    if (!props?.common?.tenancyList) {
      props?.fetchTenancyList();
    }
  }, []);
  return translationsReady ? <Outlet /> : <LoadingOverlay />;
};
RootLayout.propTypes = {
  fetchTenancyList: PropTypes.func,
  common: PropTypes.object,
  getTranslatetList: PropTypes.func,
  getCountryList: PropTypes.func
};
export default connect(state => ({
  common: state?.common
}), dispatch => bindActionCreators(commonAction, dispatch))(RootLayout);