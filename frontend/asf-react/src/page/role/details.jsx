import { ProDescriptions } from '@ant-design/pro-components';
import { useTranslation } from 'react-i18next';
import React, { Fragment, useEffect, useState } from 'react';
import * as roleAction from 'store/actions/role';
import { useDispatch, useSelector } from 'react-redux';
import { timeToDate } from 'utils/storage';
import { useSearchParams } from 'react-router';
import { head } from 'utils/head';
import { Tag } from 'antd';
import { ProTableCompat } from 'components/index';
const Details = () => {
  const dispatch = useDispatch();
  const tenancyList = useSelector((state) => state?.common?.tenancyList);
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const id = searchParams.get('id');
  const [details, setDetails] = useState(null);
  useEffect(() => {
    setDetails(null);
    if (!id) return undefined;

    let active = true;
    dispatch(roleAction.detailsRole({ id }))
      .then((result) => { if (active) setDetails(result); })
      .catch(() => {});
    return () => { active = false; };
  }, [dispatch, id]);
  const departementColumns = [{
    title: 'ID',
    dataIndex: 'id',
    key: 'id',
    fixed: 'left',
    width: 100
  }, {
    title: t('ui.department-name'),
    dataIndex: 'name',
    width: 100,
    key: 'name'
  },{
    title: t('ui.tenant'),
    dataIndex: 'tenancyId',
    width: 100,
    key: 'tenancyId',
    render: (text)=>{
      let data = tenancyList?.find(f=>f.id == text);
      return <span>{data?.name}</span>;
    }
  }, {
    title: t('ui.department-status'),
    dataIndex: 'enable',
    width: 80,
    key: 'enable',
    render: (text) => {
      const mapStatus = {
        0: t('ui.disabled'),
        1: t('ui.enabled')
      };
      return mapStatus[text];
    }
  }, {
    title: t('ui.created-at'),
    dataIndex: 'createTime',
    key: 'createTime',
    width: 100,
    render: (text) => {
      return timeToDate(text, 'YYYY-MM-DD  HH:mm:ss');
    }
  }];
  const permissionColumns = [{
    title: t('ui.permission-id'),
    dataIndex: 'id',
    key: 'id',
    fixed: 'left',
    width: 100
  }, {
    title: t('ui.tenant'),
    dataIndex: 'tenancyId',
    width: 100,
    key: 'tenancyId',
    render: (text)=>{
      let data = tenancyList?.find(f=>f.id == text);
      return <span>{data?.name}</span>;
    }
  },{
    title: t('ui.permission-code.field'),
    dataIndex: 'code',
    key: 'code',
    width: 100,
  }, {
    title: t('ui.parent-id'),
    dataIndex: 'parentId',
    key: 'parentId',
    width: 100,
  }, {
    title: t('ui.permission-name'),
    dataIndex: 'name',
    width: 100,
    key: 'name'
  }, {
    title: t('ui.permission-type'),
    dataIndex: 'type',
    key: 'type',
    width: 80,
    render: (text) => {
      let typeMap = {
        1: t('ui.menu'),
        2: t('ui.menu-item'),
        3: t('ui.function')
      };
      return typeMap[text];
    }
  }, {
    title: t('ui.system-permission'),
    dataIndex: 'isSystem',
    key: 'isSystem',
    width: 60,
    render: (text) => {
      let sysMap = {
        1: t('ui.yes'),
        0: t('ui.no')
      };
      return sysMap[text];
    }
  }, {
    title: t('ui.description'),
    dataIndex: 'description',
    width: 150,
    key: 'description'
  }, {
    title: t('ui.enabled.field'),
    dataIndex: 'enable',
    width: 80,
    key: 'enable',

    render: (text) => {
      let statusMap = {
        0: t('ui.disabled'),
        1: t('ui.enabled')
      };
      return statusMap[text];
    }
  }, {
    title: t('ui.sort-order'),
    dataIndex: 'sort',
    width: 50,
    key: 'sort'
  }, {
    title: t('ui.created-at'),
    dataIndex: 'createTime',
    width: 100,
    key: 'createTime',
    render: (text) => {
      return timeToDate(text, 'YYYY-MM-DD  HH:mm:ss');
    }
  }];
  return (
    <div className="role-details">
      {head(t('ui.role-details'))}
      {
        details && <Fragment>
          <ProDescriptions
            title={t('ui.role-details')}
            bordered
            style={{ marginBottom: '10px' }}
            column={{ xxl: 4, xl: 3, lg: 3, md: 3, sm: 2, xs: 1 }}
            columns={[
              { title: t('ui.role-name'), render: () => (details?.name) },
              { title: t('ui.enabled.field'), render: () => (details?.enable === 1 ? <Tag color="success">{t('ui.yes')}</Tag> : <Tag color="red">{t('ui.no')}</Tag>) },
              { title: t('ui.tenant'), render: () => (tenancyList?.find(f=>f.id === details?.tenancyId)?.name) },
              { title: t('ui.role-description'), render: () => (details?.description) },
            ]}
          />

          <h3 style={{ fontWeight: 600 }}>{t('ui.department')}</h3>
          <ProTableCompat dataSource={details?.department} columns={departementColumns} />

          <h3 style={{ fontWeight: 600 }}>{t('ui.granted-permissions')}</h3>
          <ProTableCompat dataSource={details?.permission} columns={permissionColumns} />
        </Fragment>
      }
    </div>
  );
};

export default Details;
