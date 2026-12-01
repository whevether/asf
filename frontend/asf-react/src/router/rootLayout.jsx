import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Outlet } from 'react-router';
import { fetchTenancyList, getCountryList, getTranslatetList } from 'store/actions/common';
import { initI18n } from 'utils/i18n';
import LoadingOverlay from 'components/LoadingOverlay';
//总布局
const RootLayout = () => {
  const dispatch = useDispatch();
  const countryList = useSelector((state) => state.common.countryList);
  const tenancyList = useSelector((state) => state.common.tenancyList);
  const [translationsReady, setTranslationsReady] = useState(false);
  useEffect(() => {
    if (countryList?.length === 0) {
      dispatch(getCountryList());
    }
    dispatch(getTranslatetList())
      .then((res) => initI18n(res))
      .catch(() => {})
      .finally(() => setTranslationsReady(true));
    //当没有租户列表就获取租户列表
    if (!tenancyList) {
      dispatch(fetchTenancyList());
    }
  }, []);
  return translationsReady ? <Outlet /> : <LoadingOverlay />;
};
export default RootLayout;
