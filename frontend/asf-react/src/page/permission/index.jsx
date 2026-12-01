import { useTranslation } from 'react-i18next';
import React, { useEffect, useState, useRef } from 'react';
import { head } from 'utils/head';
import { timeToDate } from 'utils/storage';
import PropTypes from 'prop-types';
import * as permissionAction from 'store/actions/permission';
import * as commonAction from 'store/actions/common';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import { BetaSchemaForm, DrawerForm, ProTable } from '@ant-design/pro-components';
import { Switch, notification, Modal } from 'antd';
import { CloudSyncOutlined, ExclamationCircleOutlined, PlusCircleOutlined } from '@ant-design/icons';
import { AuthControl } from 'components/index';
import { findParentIds } from 'utils/help';
import { useNavigate } from 'react-router';

const Index = (props) => {
  const { t } = useTranslation();
  const actionRef = useRef();
  const [showDarw, setShowDarw] = useState(false);
  const [drawType, setDrawType] = useState(0);
  const [initFromValue, setInitFromValue] = useState(null);
  const [permissionIds, setPermissionIds] = useState([]);
  const [roleOptions, setRoleOptions] = useState([]);
  const navigate = useNavigate();

  head(t('ui.permissions'));

  useEffect(() => {
    props?.permissionFunc?.fetchPermissionList({ pageSize: 200, pageNo: 1 });
  }, []);

  const onAddTree = () => {
    let list = props?.permission?.list || [];
    if (!list.some(f => f.value === '0')) {
      list = [{ label: t('ui.top-level-permission'), value: '0', children: [] }, ...list];
    }
    return list;
  };

  const isSuperAdmin = props?.userInfo?.roleName?.indexOf('superadmin') > -1 && props?.userInfo?.tenancyId === '1';

  const onOpenDarw = (type) => {
    if (type === 0 || type === 1) {
      setDrawType(type);
      setShowDarw(true);
    } else if (type === 2) {
      props?.commonFunc?.getRoleList().then((res) => {
        setRoleOptions((res || []).map((item) => ({ label: item.name, value: item.id })));
        setDrawType(type);
        setShowDarw(true);
      });
    }
  };

  const onFinish = async (data) => {
    if (drawType === 0) {
      data.parentId = data?.parentId?.slice(-1)[0];
      await props?.permissionFunc?.createPermission(data);
      notification.success({ message: t('ui.added-successfully'), description: t('ui.permission-added-successfully') });
      props?.permissionFunc?.fetchPermissionList({ pageSize: 200 });
      actionRef.current?.reload();
    } else if (drawType === 1) {
      data.parentId = data?.parentId?.[data?.parentId?.length - 2];
      data.id = initFromValue.id;
      await props?.permissionFunc?.modifyPermission(data);
      notification.success({ message: t('ui.updated-successfully'), description: t('ui.permission-updated-successfully') });
      props?.permissionFunc?.fetchPermissionList({ pageSize: 200 });
      actionRef.current?.reload();
    } else if (drawType === 2) {
      await props?.permissionFunc?.assignPermission({ ...data, ids: permissionIds });
      notification.success({ message: t('ui.assigned-successfully'), description: t('ui.permission-assigned-successfully') });
      props?.permissionFunc?.fetchPermissionList({ pageSize: 200 });
      actionRef.current?.reload();
    }
  };

  const yesNoOptions = [{ label: t('ui.no'), value: 0 }, { label: t('ui.yes'), value: 1 }];
  const formColumns = drawType === 2
    ? [{
      title: t('ui.assign-role'),
      dataIndex: 'id',
      valueType: 'select',
      fieldProps: { placeholder: t('ui.select-role'), allowClear: true, options: roleOptions },
      formItemProps: { rules: [{ required: true, message: t('ui.role-is-required') }] },
    }]
    : [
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
        title: t('ui.parent-permission'),
        dataIndex: 'parentId',
        valueType: 'cascader',
        fieldProps: { placeholder: t('ui.parent-permission'), allowClear: true, changeOnSelect: true, options: onAddTree() },
        formItemProps: { rules: [{ required: true, message: t('ui.parent-permission-is-required') }] },
      },
      {
        title: t('ui.permission-code-page-path-without-domain'),
        dataIndex: 'code',
        valueType: 'text',
        fieldProps: { placeholder: t('ui.enter-permission-code-page-path'), allowClear: true },
        formItemProps: { rules: [{ required: true, message: t('ui.permission-type-is-required') }, { type: 'string', min: 1, max: 50, message: t('ui.permission-code-page-path-length-1-to-50') }] },
      },
      {
        title: t('ui.permission-name'),
        dataIndex: 'name',
        valueType: 'text',
        fieldProps: { placeholder: t('ui.enter-permission-name'), allowClear: true },
        formItemProps: { rules: [{ required: true, message: t('ui.permission-type-is-required') }, { type: 'string', min: 2, max: 50, message: t('ui.permission-name-length-2-to-50') }] },
      },
      {
        title: t('ui.permission-description'),
        dataIndex: 'description',
        valueType: 'text',
        fieldProps: { placeholder: t('ui.enter-permission-description'), allowClear: true },
        formItemProps: { rules: [{ type: 'string', min: 2, max: 50, message: t('ui.permission-description-length-2-to-50') }] },
      },
      {
        title: t('ui.permission-type'),
        dataIndex: 'type',
        valueType: 'select',
        fieldProps: {
          placeholder: t('ui.select-permission-type'),
          allowClear: true,
          options: [{ label: t('ui.menu'), value: 1 }, { label: t('ui.menu-item'), value: 2 }, { label: t('ui.function'), value: 3 }],
        },
        formItemProps: { rules: [{ required: true, message: t('ui.permission-type-is-required') }] },
      },
      {
        title: t('ui.system-permission'),
        dataIndex: 'isSystem',
        valueType: 'select',
        fieldProps: { placeholder: t('ui.select-system-permission'), allowClear: true, options: yesNoOptions },
      },
      {
        title: t('ui.sort-order'),
        dataIndex: 'sort',
        valueType: 'digit',
        fieldProps: { placeholder: t('ui.enter-sort-order'), stringMode: true, style: { width: '100%' } },
      },
      {
        title: t('ui.enabled.field'),
        dataIndex: 'enable',
        valueType: 'select',
        fieldProps: { placeholder: t('ui.select-enabled'), allowClear: true, options: yesNoOptions },
      },
    ];

  const list = [{
    name: t('common.edit'),
    permission: 'permission.modify',
    isAction: true,
    click: (data) => {
      let initArr = findParentIds(onAddTree(), data?.parentId).filter(f => data?.parentId !== f && data?.key !== f).map(m => m);
      initArr.push(data?.parentId);
      if (data?.parentId !== '0') initArr.push(data?.key);
      setInitFromValue({
        id: data?.id,
        tenancyId: data?.tenancyId,
        code: data?.code,
        parentId: initArr,
        name: data?.name,
        type: data?.type,
        isSystem: data?.isSystem,
        description: data?.description,
        enable: data?.enable,
        sort: data?.sort
      });
      onOpenDarw(1);
    }
  }, {
    name: t('ui.permission-details'),
    permission: 'permission.details',
    click: (data) => navigate(`/control/permission/details?id=${data?.id}&parentId=${data?.parentId}`)
  }, {
    name: t('ui.assign-permissions-to-role'),
    permission: 'permission.assignpermission',
    click: (data) => {
      setPermissionIds([data.id]);
      onOpenDarw(2);
    }
  }, {
    name: t('ui.delete-permission'),
    isAction: true,
    permission: 'permission.delete.[0-9]{1,100}',
    click: (data) => {
      Modal.confirm({
        title: t('ui.delete-this-permission'),
        icon: <ExclamationCircleOutlined />,
        content: t('ui.deleting-this-permission-also-removes-its-assignments'),
        okText: t('ui.confirm'),
        cancelText: t('ui.cancel'),
        onOk: () => {
          props?.permissionFunc?.deletePermission(data?.id)
            .then(() => {
              notification.success({ message: t('ui.deleted-successfully'), description: t('ui.permission-deleted-successfully') });
              props?.permissionFunc?.fetchPermissionList({ pageSize: 200 });
              actionRef.current?.reload();
            });
        }
      });
    }
  }];

  const columns = [
    { title: t('ui.permission-id'), dataIndex: 'id', key: 'id', fixed: 'left', width: 100, search: false },
    {
      title: t('ui.tenant'),
      dataIndex: 'tenancyId',
      width: 100,
      key: 'tenancyId',
      search: false,
      render: (text) => {
        let data = props?.tenancyList?.find(f => f.id == text);
        return <span>{data?.name}</span>;
      }
    },
    { title: t('ui.permission-code.field'), dataIndex: 'code', key: 'code', width: 100 },
    { title: t('ui.parent-id'), dataIndex: 'parentId', key: 'parentId', width: 100, search: false },
    { title: t('ui.permission-name'), dataIndex: 'name', key: 'name', width: 100 },
    {
      title: t('ui.permission-type'),
      dataIndex: 'type',
      key: 'type',
      width: 80,
      valueType: 'select',
      valueEnum: { 1: { text: t('ui.menu') }, 2: { text: t('ui.menu-item') }, 3: { text: t('ui.function') } }
    },
    {
      title: t('ui.system-permission'),
      dataIndex: 'isSystem',
      key: 'isSystem',
      width: 60,
      search: false,
      render: (text) => ({ 1: t('ui.yes'), 0: t('ui.no') }[text])
    },
    { title: t('ui.description'), dataIndex: 'description', width: 150, key: 'description', search: false },
    {
      title: t('ui.enabled.field'),
      dataIndex: 'enable',
      width: 80,
      key: 'enable',
      search: false,
      render: (text, record) => {
        let statusMap = { 0: t('ui.disabled'), 1: t('ui.enabled') };
        return props?.userInfo?.actions?.includes('permission.modifystatus') ? (
          <Switch
            checked={Boolean(text)}
            checkedChildren={t('ui.enabled')}
            unCheckedChildren={t('ui.disabled')}
            onChange={(e) => {
              props?.permissionFunc?.modifyStatus({ id: record?.id, status: Number(e) }).then(() => {
                notification.success({ message: t('ui.updated-successfully'), description: t('ui.permission-status-updated-successfully') });
                actionRef.current?.reload();
              });
            }}
          />
        ) : statusMap[text];
      }
    },
    { title: t('ui.sort-order'), dataIndex: 'sort', width: 50, key: 'sort', search: false },
    {
      title: t('ui.created-at'),
      dataIndex: 'createTime',
      width: 100,
      key: 'createTime',
      search: false,
      render: (text) => timeToDate(text, 'YYYY-MM-DD  HH:mm:ss')
    },
    {
      title: t('common.action'),
      width: 150,
      key: 'action',
      fixed: 'right',
      search: false,
      render: (_, record) => <AuthControl userInfo={props?.userInfo} list={list} record={{ ...record, key: record.id }} type="menu" />
    }
  ];

  const mapTitle = { 0: t('ui.add-permission'), 1: t('ui.edit-permission'), 2: t('ui.assign-role') };

  const rowSelection = {
    checkStrictly: false,
    onSelect: (record, selected, selectedRows) => {
      setPermissionIds(selectedRows.map(m => m.id));
    },
    onSelectAll: (selected, selectedRows) => {
      setPermissionIds(selectedRows.map(m => m.id));
    }
  };

  return (
    <div>
      <ProTable
        actionRef={actionRef}
        rowKey="id"
        request={async (params) => {
          const { current, pageSize, ...rest } = params || {};
          const res = await props?.permissionFunc?.fetchPermissionList({ pageNo: current, pageSize, ...rest });
          return { data: res?.data ?? [], total: res?.totalCount ?? 0, success: true };
        }}
        columns={columns}
        scroll={{ x: 1400 }}
        pagination={{ pageSize: 200, pageSizeOptions: ['200', '500', '1000'], showSizeChanger: true, showTotal: (total) => t('ui.total', { total }) }}
        search={{ labelWidth: 'auto', searchText: t('common.query'), resetText: t('common.reset') }}
        rowSelection={rowSelection}
        toolBarRender={() => [
          <AuthControl
            key="add"
            userInfo={props?.userInfo}
            list={[{ name: t('common.add'), permission: 'permission.create', type: 'primary', icon: <PlusCircleOutlined />, click: () => { setInitFromValue(null); onOpenDarw(0); } }]}
            type="button"
          />,
          <AuthControl
            key="assign"
            userInfo={props?.userInfo}
            list={[{
              name: t('ui.assign-permissions-to-role'),
              permission: 'permission.assignpermission',
              rest: { disabled: permissionIds?.length === 0 },
              type: 'primary',
              icon: <CloudSyncOutlined />,
              click: () => {
                if (permissionIds?.length === 0) {
                  notification.error({ message: t('ui.select-a-permission-first') });
                  return;
                }
                setInitFromValue(null);
                onOpenDarw(2);
              }
            }]}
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
  permissionFunc: PropTypes.object,
  userInfo: PropTypes.object,
  commonFunc: PropTypes.object,
  permission: PropTypes.object,
  tenancyList: PropTypes.arrayOf(Object)
};

export default connect(
  state => ({ userInfo: state?.common?.data, permission: state?.permission, tenancyList: state?.common?.tenancyList }),
  dispatch => ({
    permissionFunc: bindActionCreators(permissionAction, dispatch),
    commonFunc: bindActionCreators(commonAction, dispatch)
  })
)(Index);
