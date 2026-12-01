import { useTranslation } from 'react-i18next';
import React, { Fragment, useState, useRef } from 'react';
import { head } from 'utils/head';
import { timeToDate } from 'utils/storage';
import PropTypes from 'prop-types';
import * as menuAction from 'store/actions/menu';
import * as permissionAction from 'store/actions/permission';
import * as translateAction from 'store/actions/translate';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import { Switch, notification, Modal, Tag } from 'antd';
import { createFromIconfontCN, ExclamationCircleOutlined, PlusCircleOutlined } from '@ant-design/icons';
import { BetaSchemaForm, DrawerForm, ProTable, ProDescriptions } from '@ant-design/pro-components';
import { AuthControl } from 'components/index';
import { findParentIds } from 'utils/help';

const IconFont = createFromIconfontCN({
  scriptUrl: ['https://at.alicdn.com/t/c/font_2384333_l1re7fqml8.js']
});

const Index = (props) => {
  const { t } = useTranslation();
  const actionRef = useRef();
  const [showDarw, setShowDarw] = useState(false);
  const [drawType, setDrawType] = useState(0);
  const [initFromValue, setInitFromValue] = useState(null);
  const [permissionTree, setPermissionTree] = useState([]);
  const [translateOptions, setTranslateOptions] = useState([]);

  head(t('ui.menus'));

  const isSuperAdmin = props?.userInfo?.roleName?.indexOf('superadmin') > -1 && props?.userInfo?.tenancyId === '1';
  const yesNoOptions = [{ label: t('ui.no'), value: 0 }, { label: t('ui.yes'), value: 1 }];

  const onOpenDarw = (type, data) => {
    if (type === 0 || type === 1) {
      Promise.all([
        props?.translateFunc?.fetchTranslateList({ page: 1, pageSize: 500 }),
        props?.permissionFunc?.fetchPermissionList({ pageNo: 1, pageSize: 200 })
      ]).then(res => {
        setDrawType(type);
        const permList = Array.isArray(res[1]) ? res[1] : (res[1]?.data || []);
        const translateList = Array.isArray(res[0]) ? res[0] : (res[0]?.data || []);
        setPermissionTree(permList);
        setTranslateOptions(translateList.filter(f => f?.countryCode?.toLocaleLowerCase() === 'cn').map(m => ({ label: m?.value, value: m?.keys })));
        if (data) {
          let initArr = findParentIds(permList, data?.permission?.parentId).filter(f => data?.permission?.parentId !== f && data?.permission?.id !== f).map(m => m);
          if (data?.permission?.parentId !== '0') initArr.push(data?.permission?.parentId);
          initArr.push(data?.permission?.id);
          setInitFromValue({
            id: data?.id,
            tenancyId: data?.tenancyId,
            title: data?.title,
            icon: data?.icon,
            subtitle: data?.subtitle,
            translate: data?.translate,
            permissionId: initArr,
            menuUrl: data?.menuUrl,
            externalLink: data?.externalLink,
            isSystem: data?.isSystem,
            description: data?.description,
            menuRedirect: data?.menuRedirect,
            menuHidden: data?.menuHidden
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
      await props?.menuFunc?.createMenu(data);
      notification.success({ message: t('ui.added-successfully'), description: t('ui.menu-added-successfully') });
      actionRef.current?.reload();
    } else if (drawType === 1) {
      data.permissionId = data?.permissionId?.[data?.permissionId?.length - 1];
      data.id = initFromValue.id;
      await props?.menuFunc?.modifyMenu(data);
      notification.success({ message: t('ui.updated-successfully'), description: t('ui.menu-updated-successfully') });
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
      title: t('ui.menu-permission'),
      dataIndex: 'permissionId',
      valueType: 'cascader',
      fieldProps: { placeholder: t('ui.select-menu-permission'), allowClear: true, changeOnSelect: true, options: permissionTree },
      formItemProps: { rules: [{ required: true, message: t('ui.menu-permission-is-required') }] },
    },
    {
      title: t('ui.menu-title'),
      dataIndex: 'title',
      valueType: 'text',
      fieldProps: { placeholder: t('ui.enter-menu-title'), allowClear: true },
      formItemProps: { rules: [{ required: true, message: t('ui.menu-title-is-required') }, { type: 'string', min: 2, max: 50, message: t('ui.menu-title-length-2-to-50') }] },
    },
    {
      title: t('ui.menu-url'),
      dataIndex: 'menuUrl',
      valueType: 'text',
      fieldProps: { placeholder: t('ui.enter-menu-url'), allowClear: true },
      formItemProps: { rules: [{ required: true, message: t('ui.menu-url-is-required') }, { type: 'string', min: 1, max: 50, message: t('ui.menu-url-length-1-to-50') }] },
    },
    {
      title: t('ui.menu-icon'),
      dataIndex: 'icon',
      valueType: 'text',
      fieldProps: { placeholder: t('ui.enter-menu-icon'), allowClear: true },
      formItemProps: { rules: [{ required: true, message: t('ui.menu-icon-is-required') }, { type: 'string', min: 1, max: 50, message: t('ui.menu-icon-length-1-to-50') }] },
    },
    {
      title: t('ui.menu-translation-key'),
      dataIndex: 'translate',
      valueType: 'select',
      fieldProps: { placeholder: t('ui.select-translation'), allowClear: true, options: translateOptions },
    },
    {
      title: t('ui.menu-subtitle'),
      dataIndex: 'subtitle',
      valueType: 'text',
      fieldProps: { placeholder: t('ui.enter-menu-subtitle'), allowClear: true },
      formItemProps: { rules: [{ type: 'string', min: 2, max: 50, message: t('ui.menu-subtitle-length-1-to-50') }] },
    },
    {
      title: t('ui.external-url'),
      dataIndex: 'externalLink',
      valueType: 'text',
      fieldProps: { placeholder: t('ui.enter-external-url'), allowClear: true },
      formItemProps: { rules: [{ type: 'string', min: 2, max: 50, message: t('ui.external-url-length-1-to-50') }] },
    },
    {
      title: t('ui.menu-redirect-url'),
      dataIndex: 'menuRedirect',
      valueType: 'text',
      fieldProps: { placeholder: t('ui.enter-menu-redirect-url'), allowClear: true },
      formItemProps: { rules: [{ type: 'string', min: 2, max: 50, message: t('ui.menu-redirect-url-length-1-to-50') }] },
    },
    {
      title: t('ui.menu-description'),
      dataIndex: 'description',
      valueType: 'text',
      fieldProps: { placeholder: t('ui.enter-menu-description'), allowClear: true },
      formItemProps: { rules: [{ type: 'string', min: 2, max: 50, message: t('ui.menu-description-length-1-to-50') }] },
    },
    {
      title: t('ui.hide-menu'),
      dataIndex: 'menuHidden',
      valueType: 'select',
      fieldProps: { placeholder: t('ui.select-hide-menu'), allowClear: true, options: yesNoOptions },
    },
    {
      title: t('ui.system-menu'),
      dataIndex: 'isSystem',
      valueType: 'select',
      fieldProps: { placeholder: t('ui.select-system-menu'), allowClear: true, options: yesNoOptions },
    },
  ];

  const list = [{
    name: t('common.edit'),
    permission: 'menu.modify',
    isAction: true,
    click: (data) => onOpenDarw(1, data)
  }, {
    name: t('ui.menu-details'),
    permission: 'menu.details',
    click: (data) => {
      const mapType = { 1: t('ui.menu-group'), 2: t('ui.menu-item'), 3: t('ui.function') };
      Modal.confirm({
        title: t('ui.menu-details'),
        width: '100%',
        content: (
          <Fragment>
            <ProDescriptions
              title={t('ui.menu-details')} bordered style={{ marginBottom: '10px' }} column={{ xxl: 4, xl: 3, lg: 3, md: 3, sm: 2, xs: 1 }}
              columns={[
                { title: t('ui.menu-title'), render: () => (data?.title) },
                { title: t('ui.menu-subtitle'), render: () => (data?.subtitle) },
                { title: t('ui.menu-url'), render: () => (data?.menuUrl) },
                { title: t('ui.system-menu'), render: () => (data?.isSystem === 1 ? <Tag color="success">{t('ui.yes')}</Tag> : <Tag color="red">{t('ui.no')}</Tag>) },
                { title: t('ui.hide-menu'), render: () => (data?.menuHidden === 1 ? <Tag title={t('ui.hidden')} color="red" /> : <Tag color="success">{t('ui.visible')}</Tag>) },
                { title: t('ui.menu-icon'), render: () => (data?.icon) },
                { title: t('ui.menu-description'), render: () => (data?.description) },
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
    name: t('ui.delete-menu'),
    permission: 'menu.delete.[0-9]{1,100}',
    click: (data) => {
      Modal.confirm({
        title: t('ui.delete-this-menu'),
        icon: <ExclamationCircleOutlined />,
        content: t('ui.deleting-this-menu-is-permanent'),
        okText: t('ui.confirm'),
        cancelText: t('ui.cancel'),
        onOk: () => {
          props?.menuFunc?.deleteMenu(data?.id)
            .then(() => {
              notification.success({ message: t('ui.deleted-successfully'), description: t('ui.menu-deleted-successfully') });
              actionRef.current?.reload();
            });
        }
      });
    }
  }];

  const columns = [
    { title: t('ui.menu-id'), dataIndex: 'id', key: 'id', fixed: 'left', width: 100, search: false },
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
    { title: t('ui.menu-title'), dataIndex: 'title', key: 'title', width: 100 },
    { title: t('ui.menu-subtitle'), dataIndex: 'subtitle', key: 'subtitle', width: 100, search: false },
    { title: t('ui.menu-permission-id'), dataIndex: 'permissionId', key: 'permissionId', width: 120, hideInTable: true },
    { title: t('ui.menu-url'), dataIndex: 'menuUrl', key: 'menuUrl', width: 150 },
    { title: t('ui.external-url'), dataIndex: 'externalLink', key: 'externalLink', width: 150, search: false },
    { title: t('ui.menu-redirect-url'), dataIndex: 'menuRedirect', key: 'menuRedirect', width: 150, search: false },
    {
      title: t('ui.menu-icon'),
      dataIndex: 'icon',
      width: 100,
      key: 'icon',
      search: false,
      render: (text) => text ? <IconFont type={text} /> : null
    },
    { title: t('ui.permission-id.field'), dataIndex: 'permissionId', key: 'permissionId', width: 100 },
    { title: t('ui.description'), dataIndex: 'description', width: 150, key: 'description', search: false },
    {
      title: t('ui.hide-menu'),
      dataIndex: 'menuHidden',
      key: 'menuHidden',
      width: 80,
      search: false,
      render: (text, record) => {
        let statusMap = { 0: t('ui.visible.field'), 1: t('ui.hidden') };
        return props?.userInfo?.actions?.includes('menu.modifyhidden') ? (
          <Switch
            checked={Boolean(text)}
            checkedChildren={t('ui.hidden')}
            unCheckedChildren={t('ui.visible.field')}
            onChange={(e) => {
              props?.menuFunc?.modifyHidden({ id: record?.id, status: Number(e) }).then(() => {
                notification.success({ message: t('ui.updated-successfully'), description: t('ui.menu-visibility-updated-successfully') });
                actionRef.current?.reload();
              });
            }}
          />
        ) : statusMap[text];
      }
    },
    { title: t('ui.translations'), dataIndex: 'translate', width: 100, key: 'translate', search: false },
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

  const mapTitle = { 0: t('ui.add-menu'), 1: t('ui.edit-menu') };

  return (
    <div>
      <ProTable
        actionRef={actionRef}
        rowKey="id"
        request={async (params) => {
          const { current, pageSize, ...rest } = params || {};
          const res = await props?.menuFunc?.fetchMenuList({ pageNo: current, pageSize, ...rest });
          return { data: res?.data ?? [], total: res?.totalCount ?? 0, success: true };
        }}
        columns={columns}
        scroll={{ x: 1400 }}
        pagination={{ pageSize: 20, pageSizeOptions: ['10', '20', '50', '100'], showSizeChanger: true, showTotal: (total) => t('ui.total', { total }) }}
        search={{ labelWidth: 'auto', searchText: t('common.query'), resetText: t('common.reset') }}
        toolBarRender={() => [
          <AuthControl
            key="add"
            userInfo={props?.userInfo}
            list={[{ name: t('common.add'), permission: 'menu.create', type: 'primary', icon: <PlusCircleOutlined />, click: () => { setInitFromValue(null); onOpenDarw(0); } }]}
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
  menuFunc: PropTypes.object,
  permissionFunc: PropTypes.object,
  translateFunc: PropTypes.object,
  userInfo: PropTypes.object,
  menu: PropTypes.object,
  tenancyList: PropTypes.arrayOf(Object)
};

export default connect(
  state => ({ userInfo: state?.common?.data, menu: state?.menu, tenancyList: state?.common?.tenancyList }),
  dispatch => ({
    menuFunc: bindActionCreators(menuAction, dispatch),
    translateFunc: bindActionCreators(translateAction, dispatch),
    permissionFunc: bindActionCreators(permissionAction, dispatch)
  })
)(Index);
