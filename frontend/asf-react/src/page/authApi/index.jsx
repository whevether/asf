import { useTranslation } from 'react-i18next';
import React, { Fragment, useState, useRef } from 'react';
import { head } from 'utils/head';
import { timeToDate } from 'utils/storage';
import PropTypes from 'prop-types';
import * as apiAuthAction from 'store/actions/authApi';
import * as permissionAction from 'store/actions/permission';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import { Switch, notification, Modal, Tag } from 'antd';
import { ExclamationCircleOutlined, PlusCircleOutlined } from '@ant-design/icons';
import { BetaSchemaForm, DrawerForm, ProTable, ProDescriptions } from '@ant-design/pro-components';
import { AuthControl } from 'components/index';
import { findParentIds } from 'utils/help';

const Index = (props) => {
  const { t } = useTranslation();
  const actionRef = useRef();
  const [showDarw, setShowDarw] = useState(false);
  const [drawType, setDrawType] = useState(0);
  const [initFromValue, setInitFromValue] = useState(null);
  const [permissionTree, setPermissionTree] = useState([]);

  head(t('ui.apis'));

  const isSuperAdmin = props?.userInfo?.roleName?.indexOf('superadmin') > -1 && props?.userInfo?.tenancyId === '1';
  const yesNoOptions = [{ label: t('ui.no'), value: 0 }, { label: t('ui.yes'), value: 1 }];
  const httpMethodOptions = [
    { label: 'get', value: 'get' },
    { label: 'post', value: 'post' },
    { label: 'put', value: 'put' },
    { label: 'delete', value: 'delete' },
  ];

  const onOpenDarw = (type, data) => {
    if (type === 0 || type === 1) {
      props?.permissionFunc?.fetchPermissionList({ pageSize: 9999 })
        .then(res => {
          setDrawType(type);
          const permList = Array.isArray(res) ? res : (res?.data || []);
          setPermissionTree(permList);
          if (data) {
            let initArr = findParentIds(permList, data?.permission?.parentId).filter(f => data?.permission?.parentId !== f && data?.permission?.id !== f).map(m => m);
            if (data?.permission?.parentId !== '0') initArr.push(data?.permission?.parentId);
            initArr.push(data?.permission?.id);
            setInitFromValue({
              id: data?.id,
              tenancyId: data?.tenancyId,
              name: data?.name,
              path: data?.path,
              httpMethods: data?.httpMethods?.split(','),
              permissionId: initArr,
              status: data?.status,
              type: data?.type,
              isSystem: data?.isSystem,
              description: data?.description,
              isLogger: data?.isLogger
            });
          } else {
            setInitFromValue(null);
          }
          setShowDarw(true);
        });
    }
  };

  const onFinish = async (data) => {
    if (drawType === 0) {
      data.permissionId = data?.permissionId?.slice(-1)[0];
      data.httpMethods = data?.httpMethods?.join(',');
      await props?.apiAuthFunc?.createApi(data);
      notification.success({ message: t('ui.added-successfully'), description: t('ui.api-added-successfully') });
      actionRef.current?.reload();
    } else if (drawType === 1) {
      data.permissionId = data?.permissionId?.[data?.permissionId?.length - 1];
      data.httpMethods = data?.httpMethods?.join(',');
      data.id = initFromValue.id;
      await props?.apiAuthFunc?.modifyApi(data);
      notification.success({ message: t('ui.updated-successfully'), description: t('ui.api-updated-successfully') });
      actionRef.current?.reload();
    }
  };

  const formColumns = [
    ...(isSuperAdmin ? [{
      title: t('ui.tenant.field'),
      dataIndex: 'tenancyId',
      valueType: 'select',
      fieldProps: {
        placeholder: t('ui.select-tenant'),
        allowClear: true,
        options: (props?.tenancyList || []).map((item) => ({ label: item.name, value: item.id })),
      },
      formItemProps: { rules: [{ required: true, message: t('ui.tenant-is-required') }] },
    }] : []),
    {
      title: t('ui.api-permission'),
      dataIndex: 'permissionId',
      valueType: 'cascader',
      fieldProps: { placeholder: t('ui.select-api-permission'), allowClear: true, changeOnSelect: true, options: permissionTree },
      formItemProps: { rules: [{ required: true, message: t('ui.api-permission-is-required') }] },
    },
    {
      title: t('ui.api-name'),
      dataIndex: 'name',
      valueType: 'text',
      fieldProps: { placeholder: t('ui.enter-api-name'), allowClear: true },
      formItemProps: { rules: [{ required: true, message: t('ui.api-name-is-required') }, { type: 'string', min: 2, max: 50, message: t('ui.api-name-length-2-to-50') }] },
    },
    {
      title: t('ui.api-path'),
      dataIndex: 'path',
      valueType: 'text',
      fieldProps: { placeholder: t('ui.enter-api-path'), allowClear: true },
      formItemProps: { rules: [{ required: true, message: t('ui.api-path-is-required') }, { type: 'string', min: 2, max: 50, message: t('ui.api-path-length-1-to-50') }] },
    },
    {
      title: t('ui.api-status'),
      dataIndex: 'status',
      valueType: 'select',
      fieldProps: {
        placeholder: t('ui.select-api-status'),
        allowClear: true,
        options: [{ label: t('ui.disabled'), value: 0 }, { label: t('ui.enabled'), value: 1 }],
      },
    },
    {
      title: t('ui.log-requests'),
      dataIndex: 'isLogger',
      valueType: 'select',
      fieldProps: { placeholder: t('ui.select-log-requests'), allowClear: true, options: yesNoOptions },
    },
    {
      title: t('ui.system-permission'),
      dataIndex: 'isSystem',
      valueType: 'select',
      fieldProps: { placeholder: t('ui.select-system-permission'), allowClear: true, options: yesNoOptions },
    },
    {
      title: t('ui.api-type'),
      dataIndex: 'type',
      valueType: 'select',
      fieldProps: {
        placeholder: t('ui.select-api-type'),
        allowClear: true,
        options: [{ label: t('ui.open-api'), value: 1 }, { label: t('ui.authorized-api'), value: 2 }],
      },
      formItemProps: { rules: [{ required: true, message: t('ui.api-type-is-required') }] },
    },
    {
      title: t('ui.http-methods'),
      dataIndex: 'httpMethods',
      valueType: 'select',
      fieldProps: { mode: 'multiple', placeholder: t('ui.select-http-methods'), allowClear: true, options: httpMethodOptions },
      formItemProps: { rules: [{ required: true, message: t('ui.http-methods-is-required') }] },
    },
    {
      title: t('ui.api-description'),
      dataIndex: 'description',
      valueType: 'textarea',
      fieldProps: { placeholder: t('ui.enter-api-description') },
      formItemProps: { rules: [{ type: 'string', min: 1, max: 500, message: t('ui.api-description-length-1-to-500') }] },
    },
  ];

  const list = [{
    name: t('common.edit'),
    permission: 'api.modify',
    isAction: true,
    click: (data) => onOpenDarw(1, data)
  }, {
    name: t('ui.api-details'),
    permission: 'api.details',
    click: (data) => {
      const mapType = { 1: t('ui.menu-group'), 2: t('ui.menu-item'), 3: t('ui.function') };
      Modal.confirm({
        width: '100%',
        content: (
          <Fragment>
            <ProDescriptions
              title={t('ui.authorized-api-details')} bordered style={{ marginBottom: '10px' }} column={{ xxl: 4, xl: 3, lg: 3, md: 3, sm: 2, xs: 1 }}
              columns={[
                { title: t('ui.api-name'), render: () => (data?.name) },
                { title: t('ui.http-method'), render: () => (<Tag color="success">{data?.httpMethods}</Tag>) },
                { title: t('ui.api-status'), render: () => (data?.status === 0 ? <Tag color="red">{t('ui.disabled')}</Tag> : <Tag color="success">{t('ui.enabled')}</Tag>) },
                { title: t('ui.api-type'), render: () => (data?.type === 1 ? t('ui.public-api') : t('ui.authorized-api')) },
                { title: t('ui.system-api'), render: () => (data?.isSystem === 1 ? <Tag color="success">{t('ui.yes')}</Tag> : <Tag color="red">{t('ui.no')}</Tag>) },
                { title: t('ui.log-requests'), render: () => (data?.isLogger === 1 ? <Tag color="success">{t('ui.yes')}</Tag> : <Tag color="red">{t('ui.no')}</Tag>) },
                { title: t('ui.api-path'), render: () => (data?.path) },
                { title: t('ui.api-description'), render: () => (data?.description) },
                { title: t('ui.created-at'), render: () => (timeToDate(data?.createTime, 'YYYY-MM-DD  HH:mm:ss')) },
              ]}
            />
            <ProDescriptions
              title={t('ui.permission-details')} bordered style={{ marginBottom: '10px' }} column={{ xxl: 4, xl: 3, lg: 3, md: 3, sm: 2, xs: 1 }}
              columns={[
                { title: t('ui.permission-name'), render: () => (data?.permission?.name) },
                { title: t('ui.permission-type'), render: () => (mapType[data?.permission?.type]) },
                { title: t('ui.sort-order'), render: () => (data?.permission?.sort) },
                { title: t('ui.system-permission'), render: () => (data?.permission?.isSystem === 1 ? <Tag color="success">{t('ui.yes')}</Tag> : <Tag color="red">{t('ui.no')}</Tag>) },
                { title: t('ui.permission-code'), render: () => (data?.permission?.code) },
                { title: t('ui.enabled.field'), render: () => (data?.permission?.enable === 1 ? t('ui.enabled') : <Tag color="red">{t('ui.disabled')}</Tag>) },
              ]}
            />
          </Fragment>
        )
      });
    }
  }, {
    name: t('ui.delete-api'),
    permission: 'api.delete.[0-9]{1,100}',
    click: (data) => {
      Modal.confirm({
        title: t('ui.delete-this-api'),
        icon: <ExclamationCircleOutlined />,
        content: t('ui.deleting-this-api-is-permanent'),
        okText: t('ui.confirm'),
        cancelText: t('ui.cancel'),
        onOk: () => {
          props?.apiAuthFunc?.deleteApi(data?.id)
            .then(() => {
              notification.success({ message: t('ui.deleted-successfully'), description: t('ui.api-deleted-successfully') });
              actionRef.current?.reload();
            });
        }
      });
    }
  }];

  const columns = [
    { title: 'ID', dataIndex: 'id', key: 'id', fixed: 'left', width: 100, search: false },
    {
      title: t('ui.tenant'),
      dataIndex: 'tenancyId',
      width: 100,
      key: 'tenancyId',
      search: false,
      render: (text) => {
        let d = props?.tenancyList?.find(f => f.id == text);
        return <span>{d?.name}</span>;
      }
    },
    { title: t('ui.api-name'), dataIndex: 'name', key: 'name', width: 100 },
    { title: t('ui.http-method'), dataIndex: 'httpMethods', width: 70, key: 'httpMethods', search: false },
    {
      title: t('ui.api-status'),
      dataIndex: 'status',
      width: 80,
      key: 'status',
      valueType: 'select',
      valueEnum: { 0: { text: t('ui.disabled') }, 1: { text: t('ui.enabled') } },
      render: (text, record) => {
        const mapStatus = { 0: t('ui.disabled'), 1: t('ui.enabled') };
        return props?.userInfo?.actions?.includes('api.modifystatus') ? (
          <Switch
            checked={Boolean(text)}
            checkedChildren={t('ui.enabled')}
            unCheckedChildren={t('ui.disabled')}
            onChange={(e) => {
              props?.apiAuthFunc?.modifyStatus({ id: record?.id, status: Number(e) }).then(() => {
                notification.success({ message: t('ui.updated-successfully'), description: t('ui.api-status-updated-successfully') });
                actionRef.current?.reload();
              });
            }}
          />
        ) : mapStatus[text];
      }
    },
    {
      title: t('ui.api-type'),
      dataIndex: 'type',
      width: 80,
      key: 'type',
      search: false,
      render: (text) => ({ 1: t('ui.public-api'), 2: t('ui.authorized-api') }[text])
    },
    {
      title: t('ui.system-api'),
      dataIndex: 'isSystem',
      width: 60,
      key: 'isSystem',
      search: false,
      render: (text) => ({ 0: t('ui.no'), 1: t('ui.yes') }[text])
    },
    {
      title: t('ui.log-requests'),
      dataIndex: 'isLogger',
      width: 60,
      key: 'isLogger',
      search: false,
      render: (text) => ({ 0: t('ui.no'), 1: t('ui.yes') }[text])
    },
    { title: t('ui.api-path'), dataIndex: 'path', key: 'path', width: 100 },
    { title: t('ui.api-permission-id'), dataIndex: 'permissionId', key: 'permissionId', width: 100, hideInTable: true },
    { title: t('ui.permission-id.field'), dataIndex: 'permissionId', key: 'permissionIdShow', width: 100, search: false },
    { title: t('ui.description'), dataIndex: 'description', width: 150, key: 'description', search: false },
    {
      title: t('ui.created-at'),
      dataIndex: 'createTime',
      key: 'createTime',
      width: 100,
      search: false,
      render: (text) => timeToDate(text, 'YYYY-MM-DD  HH:mm:ss')
    },
    {
      title: t('common.action'),
      key: 'action',
      width: 150,
      fixed: 'right',
      search: false,
      render: (_, record) => <AuthControl userInfo={props?.userInfo} list={list} record={{ ...record, key: record.id }} type="menu" />
    }
  ];

  const mapTitle = { 0: t('ui.add-api'), 1: t('ui.edit-api') };

  return (
    <div>
      <ProTable
        actionRef={actionRef}
        rowKey="id"
        request={async (params) => {
          const { current, pageSize, ...rest } = params || {};
          const res = await props?.apiAuthFunc?.fetchApiList({ pageNo: current, pageSize, ...rest });
          return { data: res?.data ?? [], total: res?.totalCount ?? 0, success: true };
        }}
        columns={columns}
        scroll={{ x: 1200 }}
        pagination={{ pageSize: 20, pageSizeOptions: ['10', '20', '50', '100'], showSizeChanger: true, showTotal: (total) => t('ui.total', { total }) }}
        search={{ labelWidth: 'auto', searchText: t('common.query'), resetText: t('common.reset') }}
        toolBarRender={() => [
          <AuthControl
            key="add"
            userInfo={props?.userInfo}
            list={[{ name: t('common.add'), permission: 'api.create', type: 'primary', icon: <PlusCircleOutlined />, click: () => { setInitFromValue(null); onOpenDarw(0); } }]}
            type="button"
          />
        ]}
      />
      <DrawerForm
        title={mapTitle[drawType]}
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
  apiAuthFunc: PropTypes.object,
  permissionFunc: PropTypes.object,
  userInfo: PropTypes.object,
  authApi: PropTypes.object,
  tenancyList: PropTypes.arrayOf(Object)
};

export default connect(
  state => ({ userInfo: state?.common?.data, authApi: state?.authApi, tenancyList: state?.common?.tenancyList }),
  dispatch => ({
    apiAuthFunc: bindActionCreators(apiAuthAction, dispatch),
    permissionFunc: bindActionCreators(permissionAction, dispatch)
  })
)(Index);
