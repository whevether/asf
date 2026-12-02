import { useTranslation } from 'react-i18next';
import React, { useState, useRef } from 'react';
import { head } from 'utils/head';
import { timeToDate } from 'utils/storage';
import * as roleAuthAction from 'store/actions/role';
import * as commonAction from 'store/actions/common';
import { useDispatch, useSelector } from 'react-redux';
import { BetaSchemaForm, DrawerForm, ProTable } from '@ant-design/pro-components';
import { App, Switch } from 'antd';
import { ExclamationCircleOutlined, PlusCircleOutlined } from '@ant-design/icons';
import { AuthControl } from 'components/index';
import { useNavigate } from 'react-router';

const Index = () => {
  const dispatch = useDispatch();
  const userInfo = useSelector((state) => state?.common?.data);
  const tenancyList = useSelector((state) => state?.common?.tenancyList);
  const { t } = useTranslation();
  const { notification, modal } = App.useApp();
  const actionRef = useRef();
  const navigate = useNavigate();
  const [showDarw, setShowDarw] = useState(false);
  const [drawType, setDrawType] = useState(0);
  const [initFromValue, setInitFromValue] = useState(null);
  const [permissionOptions, setPermissionOptions] = useState([]);

  head(t('ui.roles'));

  const isSuperAdmin = userInfo?.roleName?.indexOf('superadmin') > -1 && userInfo?.tenancyId === '1';

  const onOpenDarw = (type) => {
    if (type === 0) {
      setDrawType(0);
      setPermissionOptions([]);
      setShowDarw(true);
    } else if (type === 1 || type === 2) {
      dispatch(commonAction.getPermissionList()).then((res) => {
        setDrawType(type);
        setPermissionOptions((res ?? []).map((item) => ({ label: item.name, value: item.id })));
        setShowDarw(true);
      });
    }
  };

  const onFinish = async (data) => {
    if (drawType === 0) {
      await dispatch(roleAuthAction.createRole(data));
      notification.success({ title: t('ui.added-successfully'), description: t('ui.role-added-successfully') });
      actionRef.current?.reload();
    } else if (drawType === 1) {
      data.id = initFromValue.id;
      await dispatch(roleAuthAction.modifyRole(data));
      notification.success({ title: t('ui.updated-successfully'), description: t('ui.role-updated-successfully') });
      actionRef.current?.reload();
    } else if (drawType === 2) {
      data.id = initFromValue.id;
      await dispatch(roleAuthAction.assignPermission(data));
      notification.success({ title: t('ui.assigned-successfully'), description: t('ui.role-permissions-assigned-successfully') });
      actionRef.current?.reload();
    }
  };

  const tenancyColumn = {
    title: t('ui.tenant.field'),
    dataIndex: 'tenancyId',
    valueType: 'select',
    fieldProps: {
      placeholder: t('ui.select-tenant'),
      allowClear: true,
      options: (tenancyList || []).map((item) => ({ label: item.name, value: item.id })),
    },
    formItemProps: { rules: [{ required: true, message: t('ui.tenant-is-required') }] },
  };
  const roleColumns = [
    {
      title: t('ui.role-name'),
      dataIndex: 'name',
      valueType: 'text',
      fieldProps: { placeholder: t('ui.enter-role-name'), allowClear: true },
      formItemProps: { rules: [{ type: 'string', min: 2, max: 50, message: t('ui.role-name-length-2-to-50') }] },
    },
    {
      title: t('ui.role-enabled'),
      dataIndex: 'enable',
      valueType: 'select',
      fieldProps: {
        placeholder: t('ui.select-enabled.field'),
        allowClear: true,
        options: [{ label: t('ui.disabled'), value: 0 }, { label: t('ui.enabled'), value: 1 }],
      },
    },
    {
      title: t('ui.permission-description'),
      dataIndex: 'description',
      valueType: 'text',
      fieldProps: { placeholder: t('ui.enter-permission-description'), allowClear: true },
      formItemProps: { rules: [{ type: 'string', min: 2, max: 50, message: t('ui.permission-description-length-2-to-50') }] },
    },
  ];
  const formColumns = drawType === 2
    ? [{
      title: t('ui.assign-permission'),
      dataIndex: 'ids',
      valueType: 'select',
      fieldProps: { mode: 'multiple', placeholder: t('ui.select-permission'), allowClear: true, options: permissionOptions },
      formItemProps: { rules: [{ required: true, message: t('ui.permission-is-required') }] },
    }]
    : [
      ...(isSuperAdmin ? [tenancyColumn] : []),
      ...(drawType === 1 ? [{
        title: t('ui.role-permissions'),
        dataIndex: 'permissionId',
        valueType: 'select',
        fieldProps: { mode: 'multiple', placeholder: t('ui.select-role-permissions'), allowClear: true, options: permissionOptions },
        formItemProps: { rules: [{ required: true, message: t('ui.role-permissions-is-required') }] },
      }] : []),
      ...roleColumns,
    ];

  const list = [
    {
      name: t('common.edit'),
      permission: 'role.modify',
      isAction: true,
      click: (data) => {
        dispatch(roleAuthAction.detailsRole({ id: data?.id })).then((res) => {
          setInitFromValue({
            id: data?.id,
            tenancyId: data?.tenancyId,
            name: data?.name,
            enable: data?.enable,
            description: data?.description,
            permissionId: res?.permission?.map((m) => m.id),
          });
          onOpenDarw(1);
        });
      },
    },
    {
      name: t('ui.role-details'),
      permission: 'role.details',
      click: (data) => navigate(`/control/role/details?id=${data?.id}`),
    },
    {
      name: t('ui.assign-role-permissions'),
      permission: 'role.assignpermission',
      click: (data) => {
        dispatch(roleAuthAction.detailsRole({ id: data?.id })).then((res) => {
          setInitFromValue({ id: data?.id, ids: res?.permission?.map((m) => m?.id) });
          onOpenDarw(2);
        });
      },
    },
    {
      name: t('ui.delete-role'),
      permission: 'role.delete.[0-9]{1,100}',
      click: (data) => {
        modal.confirm({
          title: t('ui.delete-role.field'),
          icon: <ExclamationCircleOutlined />,
          content: t('ui.deleting-this-role-is-permanent-and-affects-other-users'),
          okText: t('ui.confirm'),
          cancelText: t('ui.cancel'),
          onOk: () => {
            dispatch(roleAuthAction.deleteRole(data?.id)).then(() => {
              notification.success({ title: t('ui.deleted-successfully'), description: t('ui.role-deleted-successfully') });
              actionRef.current?.reload();
            });
          },
        });
      },
    },
  ];

  const columns = [
    { title: 'ID', dataIndex: 'id', key: 'id', fixed: 'left', width: 80, search: false },
    {
      title: t('ui.tenant'),
      dataIndex: 'tenancyId',
      width: 100,
      key: 'tenancyId',
      search: false,
      render: (_, r) => tenancyList?.find((f) => f.id == r.tenancyId)?.name ?? '-',
    },
    { title: t('ui.role-name'), dataIndex: 'name', width: 120, key: 'name' },
    {
      title: t('ui.role-status'),
      dataIndex: 'enable',
      width: 100,
      key: 'enable',
      search: false,
      render: (_, record) => {
        const mapStatus = { 0: t('ui.disabled'), 1: t('ui.enabled') };
        return userInfo?.actions?.includes('role.modifystatus') ? (
          <Switch
            checked={Boolean(record.enable)}
            checkedChildren={t('ui.enabled')}
            unCheckedChildren={t('ui.disabled')}
            onChange={(e) => {
              dispatch(roleAuthAction.modifyStatus({ id: record?.id, status: Number(e) })).then(() => {
                notification.success({ title: t('ui.updated-successfully'), description: t('ui.role-status-updated-successfully') });
                actionRef.current?.reload();
              });
            }}
          />
        ) : (
          mapStatus[record.enable]
        );
      },
    },
    { title: t('ui.description'), dataIndex: 'description', width: 150, key: 'description', search: false },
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
      width: 180,
      fixed: 'right',
      search: false,
      render: (_, record) => <AuthControl userInfo={userInfo} list={list} record={record} type="menu" />,
    },
  ];

  const mapTitle = { 0: t('ui.add-role'), 1: t('ui.edit-role'), 2: t('ui.assign-permission') };

  return (
    <div>
      <ProTable
        actionRef={actionRef}
        rowKey="id"
        request={async (params) => {
          const { current, pageSize, ...rest } = params || {};
          const res = await dispatch(roleAuthAction.fetchRoleList({ pageNo: current, pageSize, ...rest }));
          return { data: res?.data ?? [], total: res?.totalCount ?? 0, success: true };
        }}
        columns={columns}
        scroll={{ x: 968 }}
        pagination={{ pageSize: 20, pageSizeOptions: ['10', '20', '50', '100'], showSizeChanger: true, showTotal: (total) => t('ui.total', { total }) }}
        search={{ labelWidth: 'auto', searchText: t('common.query'), resetText: t('common.reset') }}
        toolBarRender={() => [
          <AuthControl key="add" userInfo={userInfo} list={[{ name: t('common.add'), permission: 'role.create', type: 'primary', icon: <PlusCircleOutlined />, click: () => { setInitFromValue(null); onOpenDarw(0); } }]} type="button" />,
        ]}
      />
      <DrawerForm
        title={mapTitle[drawType]}
        open={showDarw}
        layout="vertical"
        initialValues={initFromValue || {}}
        size={720}
        drawerProps={{ destroyOnHidden: true }}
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

export default Index;
