import { ProDescriptions } from '@ant-design/pro-components';
import { useTranslation } from 'react-i18next';
import React, { Fragment, useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import * as departmentAction from 'store/actions/department';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import { timeToDate } from 'utils/storage';
import { head } from 'utils/head';
import { useSearchParams } from 'react-router';
import { Tag } from 'antd';
import { ProTableCompat } from 'components/index';
const Details = (props)=>{
  const { t } = useTranslation();
  let [searchParams] = useSearchParams();
  const [details, setDetails] = useState(null);
  useEffect(()=>{
    props?.departmentFunc?.detailsDepartment({id: searchParams.get('id')})
      .then(res=>{
        setDetails(res);
      });
  },[]);
  const accountColumns = [{
    title: t('ui.account-id'),
    dataIndex: 'id',
    key: 'id',
    fixed: 'left',
    width: 100
  }, {
    title: t('ui.account-avatar'),
    dataIndex: 'avatar',
    key: 'avatar',
    width: 150,

    render: (text) => {
      return <img name="avatar" src={text} style={{ width: '50px', height: '50px', borderRadius: '50%', lineHeight: '50px' }} crossOrigin={text} />;
    }
  }, {
    title: t('ui.display-name.field'),
    dataIndex: 'name',
    width: 100,
    key: 'name'
  }, {
    title: t('account.username'),
    dataIndex: 'username',
    width: 100,
    key: 'username'
  }, {
    title: t('ui.phone-number'),
    dataIndex: 'telPhone',
    width: 100,
    key: 'telPhone'
  }, {
    title: t('ui.email'),
    dataIndex: 'email',
    width: 100,
    key: 'email'
  }, {
    title: t('ui.gender'),
    dataIndex: 'sex',
    width: 60,
    key: 'sex',
    render: (text) => {
      let sexMap = {
        0: t('ui.unknown'),
        1: t('ui.male'),
        2: t('ui.female')
      };
      return sexMap[text];
    }
  }, {
    title: t('ui.status'),
    dataIndex: 'status',
    width: 80,
    key: 'status',

    render: (text) => {
      let statusMap = {
        0: t('ui.disabled'),
        1: t('ui.enabled')
      };
      return  statusMap[text];
    }
  }, {
    title: t('ui.login-ip'),
    width: 100,
    dataIndex: 'loginIp',
    key: 'loginIp'
  }, {
    title: t('ui.login-location'),
    dataIndex: 'loginLocation',
    width: 100,
    key: 'loginLocation'
  }, {
    title: t('ui.created-at'),
    dataIndex: 'createTime',
    width: 100,
    key: 'createTime',
    render: (text) => {
      return timeToDate(text, 'YYYY-MM-DD  HH:mm:ss');
    }
  }];
  const roleColumns = [{
    title: 'ID',
    dataIndex: 'id',
    key: 'id',
    fixed: 'left',
    width: '100px'
  }, {
    title: t('ui.role-name'),
    dataIndex: 'name',
    width: 150,
    key: 'name'
  }, {
    title: t('ui.role-status'),
    dataIndex: 'enable',
    width: 150,
    key: 'enable',
    render: (text) => {
      const mapStatus = {
        0: t('ui.disabled'),
        1: t('ui.enabled')
      };
      return mapStatus[text];
    }
  }, {
    title: t('ui.description'),
    dataIndex: 'description',
    width: 150,
    key: 'description'
  }, {
    title: t('ui.created-at'),
    dataIndex: 'createTime',
    key: 'createTime',
    width: 200,
    render: (text) => {
      return timeToDate(text, 'YYYY-MM-DD  HH:mm:ss');
    }
  }];
  return (
    <div className="department-details">
      {head(t('ui.department-details'))}
      {
        details && <Fragment>
          <ProDescriptions
            title={t('ui.department-details')}
            bordered
            style={{ marginBottom: '10px' }}
            column={{ xxl: 4, xl: 3, lg: 3, md: 3, sm: 2, xs: 1 }}
            columns={[
              { title: t('ui.department-name'), render: () => (details?.name) },
              { title: t('ui.enabled.field'), render: () => (details?.enable === 1 ? <Tag color="success">{t('ui.yes')}</Tag> : <Tag color="red">{t('ui.no')}</Tag>) },
              { title: t('ui.tenant'), render: () => (props?.tenancyList.find(f=>f.id === details?.tenancyId)?.name) },
              { title: t('ui.sort-order'), render: () => (details?.sort) },
            ]}
          />

          <h3 style={{ fontWeight: 600 }}>{t('ui.department-accounts')}</h3>
          <ProTableCompat dataSource={details?.accounts} columns={accountColumns} />

          <h3 style={{ fontWeight: 600 }}>{t('ui.assigned-roles')}</h3>
          <ProTableCompat dataSource={details?.roles} columns={roleColumns} />
        </Fragment>
      }
    </div>
  );
};
Details.propTypes = {
  departmentFunc: PropTypes.object,
  userInfo: PropTypes.object,
  department: PropTypes.object,
  tenancyList: PropTypes.arrayOf(Object)
};
export default connect(state => ({
  userInfo: state?.common?.data,
  authApi: state?.authApi,
  tenancyList: state?.common?.tenancyList
}), dispatch => {
  return {
    departmentFunc: bindActionCreators(departmentAction, dispatch)
  };
})(Details);