import { useTranslation } from 'react-i18next';
import React, { useState, useRef } from 'react';
import { head } from 'utils/head';
import { timeToDate } from 'utils/storage';
import PropTypes from 'prop-types';
import * as tenancyAction from 'store/actions/tenancy';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import { BetaSchemaForm, DrawerForm, ProTable, ProDescriptions } from '@ant-design/pro-components';
import { Modal, notification, Tag } from 'antd';
import { ExclamationCircleOutlined, PlusCircleOutlined } from '@ant-design/icons';
import { ProTableCompat, AuthControl } from 'components/index';

const getAccountColumns = (t) => [
  { title: t('ui.account-id'), dataIndex: 'id', key: 'id', width: 80 },
  {
    title: t('ui.account-avatar'),
    dataIndex: 'avatar',
    key: 'avatar',
    width: 80,
    render: (_, r) => r.avatar ? <img src={decodeURIComponent(r.avatar)} alt="" style={{ width: 40, height: 40, borderRadius: '50%' }} /> : '-',
  },
  { title: t('ui.display-name.field'), dataIndex: 'name', width: 100, key: 'name' },
  { title: t('account.username'), dataIndex: 'username', width: 100, key: 'username' },
  { title: t('ui.phone-number'), dataIndex: 'telPhone', width: 120, key: 'telPhone' },
  { title: t('ui.email'), dataIndex: 'email', width: 140, key: 'email' },
  {
    title: t('ui.gender'),
    dataIndex: 'sex',
    width: 60,
    key: 'sex',
    render: (_, r) => ({ 0: t('ui.unknown'), 1: t('ui.male'), 2: t('ui.female') }[r.sex] ?? '-'),
  },
  {
    title: t('ui.status'),
    dataIndex: 'status',
    width: 80,
    key: 'status',
    render: (_, r) => (r.status === 0 ? t('ui.disabled') : t('ui.enabled')),
  },
  { title: t('ui.login-ip'), dataIndex: 'loginIp', width: 120, key: 'loginIp' },
  { title: t('ui.login-location'), dataIndex: 'loginLocation', width: 120, key: 'loginLocation' },
  {
    title: t('ui.created-at'),
    dataIndex: 'createTime',
    width: 160,
    key: 'createTime',
    render: (_, r) => timeToDate(r.createTime, 'YYYY-MM-DD HH:mm:ss'),
  },
];

const Index = (props) => {
  const { t } = useTranslation();
  const actionRef = useRef();
  const [showDarw, setShowDarw] = useState(false);
  const [drawType, setDrawType] = useState(0);
  const [initFromValue, setInitFromValue] = useState(null);

  head(t('ui.tenants'));

  const onOpenDarw = (type) => {
    if (type === 0 || type === 1) {
      setDrawType(type);
      setShowDarw(true);
    }
  };

  const onFinish = async (data) => {
    if (drawType === 0) {
      await props?.tenancyFunc?.createTenancy(data);
      notification.success({ message: t('ui.added-successfully'), description: t('ui.tenant-added-successfully') });
      actionRef.current?.reload();
    } else if (drawType === 1) {
      data.id = initFromValue.id;
      await props?.tenancyFunc?.modifyTenancy(data);
      notification.success({ message: t('ui.updated-successfully'), description: t('ui.tenant-updated-successfully') });
      actionRef.current?.reload();
    }
  };

  const formColumns = [
    {
      title: t('ui.tenant-name.field'),
      dataIndex: 'name',
      valueType: 'text',
      fieldProps: { placeholder: t('ui.enter-tenant-name'), allowClear: true },
      formItemProps: { rules: [{ required: true, message: t('ui.tenant-name-is-required') }, { type: 'string', min: 2, max: 50, message: t('ui.tenant-name-length-2-to-50') }] },
    },
    {
      title: t('ui.sort-order'),
      dataIndex: 'sort',
      valueType: 'digit',
      fieldProps: { placeholder: t('ui.enter-tenant-sort-order'), stringMode: true, style: { width: '100%' } },
    },
    {
      title: t('ui.level'),
      dataIndex: 'level',
      valueType: 'digit',
      fieldProps: { placeholder: t('ui.enter-tenant-level'), stringMode: true, style: { width: '100%' } },
    },
    {
      title: t('ui.tenant-status'),
      dataIndex: 'status',
      valueType: 'select',
      fieldProps: {
        placeholder: t('ui.select-tenant-status'),
        allowClear: true,
        options: [{ label: t('ui.disabled'), value: 0 }, { label: t('ui.enabled'), value: 1 }],
      },
    },
  ];

  const list = [
    {
      name: t('ui.tenant-details'),
      permission: 'tenancy.details',
      click: (data) => {
        props?.tenancyFunc?.detailsTenancy({ id: data?.id }).then((res) => {
          Modal.info({
            width: '90%',
            content: (
              <>
                <ProDescriptions
                  title={t('ui.tenant-details')} bordered column={{ xxl: 4, xl: 3, lg: 3, md: 3, sm: 2, xs: 1 }}
                  columns={[
                    { title: t('ui.tenant-name.field'), render: () => (res?.name) },
                    { title: t('ui.sort-order'), render: () => (res?.sort) },
                    { title: t('ui.enabled.field'), render: () => (res?.status === 0 ? <Tag color="red">{t('ui.disabled')}</Tag> : <Tag color="success">{t('ui.enabled')}</Tag>) },
                    { title: t('ui.tenant-level'), render: () => (res?.level) },
                    { title: t('ui.created-at'), render: () => (timeToDate(res?.createTime, 'YYYY-MM-DD HH:mm:ss')) },
                  ]}
                />
                <h3 style={{ fontWeight: 600 }}>{t('ui.tenant-accounts')}</h3>
                <ProTableCompat dataSource={res?.accounts} columns={getAccountColumns(t)} />
              </>
            ),
          });
        });
      },
    },
    {
      name: t('common.edit'),
      permission: 'tenancy.modify',
      click: (data) => {
        setInitFromValue({ id: data?.id, name: data?.name, sort: data?.sort, level: data?.level, status: data?.status });
        onOpenDarw(1);
      },
    },
    {
      name: t('ui.delete-tenant'),
      isAction: true,
      permission: 'tenancy.delete',
      click: (data) => {
        Modal.confirm({
          title: t('ui.delete-tenant.field'),
          icon: <ExclamationCircleOutlined />,
          content: t('ui.deleting-this-tenant-is-permanent'),
          okText: t('ui.confirm'),
          cancelText: t('ui.cancel'),
          onOk: () => {
            props?.tenancyFunc?.deleteTenancy({ id: data.id, status: 1 }).then(() => {
              notification.success({ message: t('ui.deleted-successfully'), description: t('ui.tenant-deleted-successfully') });
              actionRef.current?.reload();
            });
          },
        });
      },
    },
  ];

  const columns = [
    { title: 'ID', dataIndex: 'id', key: 'id', fixed: 'left', width: 80, search: false },
    { title: t('ui.tenant-name'), dataIndex: 'name', key: 'name', width: 120 },
    { title: t('ui.sort-order'), dataIndex: 'sort', key: 'sort', width: 80, search: false },
    { title: t('ui.priority'), dataIndex: 'level', key: 'level', width: 80, search: false },
    {
      title: t('ui.status'),
      dataIndex: 'status',
      key: 'status',
      width: 80,
      search: false,
      render: (_, r) => (r.status === 0 ? t('ui.disabled') : t('ui.enabled')),
    },
    {
      title: t('ui.created-at'),
      dataIndex: 'createTime',
      key: 'createTime',
      width: 160,
      search: false,
      render: (_, r) => timeToDate(r.createTime, 'YYYY-MM-DD HH:mm:ss'),
    },
    {
      title: t('common.action'),
      key: 'action',
      fixed: 'right',
      width: 150,
      search: false,
      render: (_, record) => <AuthControl userInfo={props?.userInfo} list={list} record={record} type="menu" />,
    },
  ];

  return (
    <div>
      <ProTable
        actionRef={actionRef}
        rowKey="id"
        request={async (params) => {
          const { current, pageSize, ...rest } = params || {};
          const res = await props?.tenancyFunc?.fetchTenancyList({ pageNo: current, pageSize, ...rest });
          return { data: res?.data ?? [], total: res?.totalCount ?? 0, success: true };
        }}
        columns={columns}
        scroll={{ x: 968 }}
        pagination={{ pageSize: 20, pageSizeOptions: ['10', '20', '50', '100'], showSizeChanger: true, showTotal: (total) => t('ui.total', { total }) }}
        search={{ labelWidth: 'auto', searchText: t('common.query'), resetText: t('common.reset') }}
        toolBarRender={() => [
          <AuthControl key="add" userInfo={props?.userInfo} list={[{ name: t('common.add'), permission: 'tenancy.create', type: 'primary', icon: <PlusCircleOutlined />, click: () => { setInitFromValue(null); onOpenDarw(0); } }]} type="button" />,
        ]}
      />
      <DrawerForm
        title={drawType === 0 ? t('ui.add-tenant') : t('ui.edit-tenant')}
        open={showDarw}
        layout="vertical"
        initialValues={initFromValue || {}}
        drawerProps={{ width: 720, destroyOnHidden: true }}
        onOpenChange={setShowDarw}
        onFinish={async (values) => {
          await onFinish(values);
          return true;
        }}
        onReset={() => setShowDarw(false)}
        submitter={{ searchConfig: { submitText: t('ui.ok'), resetText: t('ui.cancel') } }}
      >
        <BetaSchemaForm layoutType="Embed" submitter={false} columns={formColumns} />
      </DrawerForm>
    </div>
  );
};

Index.propTypes = {
  tenancyFunc: PropTypes.object,
  userInfo: PropTypes.object,
  tenancy: PropTypes.object,
};

export default connect(
  (state) => ({ userInfo: state?.common?.data, tenancy: state?.tenancy }),
  (dispatch) => ({ tenancyFunc: bindActionCreators(tenancyAction, dispatch) })
)(Index);
