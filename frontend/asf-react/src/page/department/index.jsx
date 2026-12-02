import { useTranslation } from 'react-i18next';
import React, { useState, useRef } from 'react';
import { head } from 'utils/head';
import { timeToDate } from 'utils/storage';
import * as departmentAction from 'store/actions/department';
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
  const [departmentTree, setDepartmentTree] = useState([]);
  const [roleOptions, setRoleOptions] = useState([]);

  head(t('ui.departments'));

  const isSuperAdmin = userInfo?.roleName?.indexOf('superadmin') > -1 && userInfo?.tenancyId === '1';

  const withTopDepartment = (list) => {
    const deps = [...(list || [])];
    if (!deps.some((item) => item.value === 0)) deps.unshift({ label: t('ui.top-level-department'), value: '0', children: [] });
    return deps;
  };

  const onOpenDarw = (type) => {
    if (type === 0) {
      dispatch(commonAction.getDepartmentList()).then((res) => {
        setDrawType(0);
        setDepartmentTree(withTopDepartment(res));
        setRoleOptions([]);
        setShowDarw(true);
      });
    } else if (type === 1) {
      Promise.all([dispatch(commonAction.getRoleList()), dispatch(commonAction.getDepartmentList())]).then(([roles, deps]) => {
        setDrawType(1);
        setDepartmentTree(withTopDepartment(deps));
        setRoleOptions((roles ?? []).map((item) => ({ label: item.name, value: item.id })));
        setShowDarw(true);
      });
    } else if (type === 2) {
      dispatch(commonAction.getRoleList()).then((res) => {
        setDrawType(2);
        setRoleOptions((res ?? []).map((item) => ({ label: item.name, value: item.id })));
        setShowDarw(true);
      });
    }
  };

  const onFinish = async (data) => {
    if (drawType === 0) {
      await dispatch(departmentAction.createDepartment(data));
      notification.success({ title: t('ui.added-successfully'), description: t('ui.department-added-successfully') });
      actionRef.current?.reload();
    } else if (drawType === 1) {
      data.id = initFromValue.id;
      await dispatch(departmentAction.modifyDepartment(data));
      notification.success({ title: t('ui.updated-successfully'), description: t('ui.department-updated-successfully') });
      actionRef.current?.reload();
    } else if (drawType === 2) {
      data.id = initFromValue.id;
      await dispatch(departmentAction.assignRole(data));
      notification.success({ title: t('ui.assigned-successfully'), description: t('ui.department-roles-assigned-successfully') });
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
  const departmentColumns = [
    {
      title: t('ui.parent-department'),
      dataIndex: 'departmentId',
      valueType: 'cascader',
      fieldProps: { placeholder: t('ui.select-department'), allowClear: true, changeOnSelect: true, options: departmentTree },
      formItemProps: { rules: [{ required: true, message: t('ui.department-is-required') }] },
    },
    {
      title: t('ui.department-name'),
      dataIndex: 'name',
      valueType: 'text',
      fieldProps: { placeholder: t('ui.enter-department-name'), allowClear: true },
      formItemProps: { rules: [{ required: true, message: t('ui.department-name-is-required') }, { type: 'string', min: 2, max: 50, message: t('ui.department-name-length-2-to-50') }] },
    },
    {
      title: t('ui.sort-order'),
      dataIndex: 'sort',
      valueType: 'digit',
      fieldProps: { placeholder: t('ui.enter-tenant-sort-order'), stringMode: true, style: { width: '100%' } },
    },
    {
      title: t('ui.department-status'),
      dataIndex: 'enable',
      valueType: 'select',
      fieldProps: {
        placeholder: t('ui.select-department-status'),
        allowClear: true,
        options: [{ label: t('ui.disabled'), value: 0 }, { label: t('ui.enabled'), value: 1 }],
      },
    },
  ];
  const formColumns = drawType === 2
    ? [{
      title: t('ui.assign-role'),
      dataIndex: 'ids',
      valueType: 'select',
      fieldProps: { mode: 'multiple', placeholder: t('ui.select-role'), allowClear: true, options: roleOptions },
      formItemProps: { rules: [{ required: true, message: t('ui.role-is-required') }] },
    }]
    : [
      ...(isSuperAdmin ? [tenancyColumn] : []),
      ...(drawType === 1 ? [{
        title: t('ui.assign-role'),
        dataIndex: 'roleIds',
        valueType: 'select',
        fieldProps: { mode: 'multiple', placeholder: t('ui.select-role'), allowClear: true, options: roleOptions },
        formItemProps: { rules: [{ required: true, message: t('ui.role-is-required') }] },
      }] : []),
      ...departmentColumns,
    ];

  const list = [
    {
      name: t('common.edit'),
      permission: 'department.modify',
      isAction: true,
      click: (data) => {
        dispatch(departmentAction.detailsDepartment({ id: data?.id })).then((res) => {
          setInitFromValue({
            id: res?.id,
            tenancyId: res?.tenancyId,
            name: res?.name,
            enable: res?.enable,
            sort: res?.sort,
            departmentId: res?.id,
            roleIds: res?.roles?.map((m) => m.id),
          });
          onOpenDarw(1);
        });
      },
    },
    {
      name: t('ui.department-details'),
      permission: 'department.details',
      click: (data) => navigate(`/control/department/details?id=${data?.id}`),
    },
    {
      name: t('ui.assign-department-roles'),
      permission: 'department.assign',
      click: (data) => {
        dispatch(departmentAction.detailsDepartment({ id: data?.id })).then((res) => {
          setInitFromValue({ id: res?.id, ids: res?.roles?.map((m) => m.id) });
          onOpenDarw(2);
        });
      },
    },
    {
      name: t('ui.delete-department'),
      permission: 'department.delete.[0-9]{1,100}',
      click: (data) => {
        modal.confirm({
          title: t('ui.delete-department.field'),
          icon: <ExclamationCircleOutlined />,
          content: t('ui.deleting-this-department-is-permanent-and-affects-other-users'),
          okText: t('ui.confirm'),
          cancelText: t('ui.cancel'),
          onOk: () => {
            dispatch(departmentAction.deleteDepartment(data?.id)).then(() => {
              notification.success({ title: t('ui.deleted-successfully'), description: t('ui.department-deleted-successfully') });
              actionRef.current?.reload();
            });
          },
        });
      },
    },
  ];

  const columns = [
    { title: 'ID', dataIndex: 'id', key: 'id', fixed: 'left', width: 80, search: false },
    { title: t('ui.department-name'), dataIndex: 'name', width: 120, key: 'name' },
    {
      title: t('ui.tenant'),
      dataIndex: 'tenancyId',
      width: 100,
      key: 'tenancyId',
      search: false,
      render: (_, r) => tenancyList?.find((f) => f.id == r.tenancyId)?.name ?? '-',
    },
    {
      title: t('ui.department-status'),
      dataIndex: 'enable',
      width: 100,
      key: 'enable',
      search: false,
      render: (_, record) => {
        const mapStatus = { 0: t('ui.disabled'), 1: t('ui.enabled') };
        return userInfo?.actions?.includes('department.modifystatus') ? (
          <Switch
            checked={Boolean(record.enable)}
            checkedChildren={t('ui.enabled')}
            unCheckedChildren={t('ui.disabled')}
            onChange={(e) => {
              dispatch(departmentAction.modifyStatus({ id: record?.id, status: Number(e) })).then(() => {
                notification.success({ title: t('ui.updated-successfully'), description: t('ui.department-status-updated-successfully') });
                actionRef.current?.reload();
              });
            }}
          />
        ) : (
          mapStatus[record.enable]
        );
      },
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
      width: 180,
      fixed: 'right',
      search: false,
      render: (_, record) => <AuthControl userInfo={userInfo} list={list} record={record} type="menu" />,
    },
  ];

  const mapTitle = { 0: t('ui.add-department'), 1: t('ui.edit-department'), 2: t('ui.assign-role') };

  return (
    <div>
      <ProTable
        actionRef={actionRef}
        rowKey="id"
        request={async (params) => {
          const { current, pageSize, ...rest } = params || {};
          const res = await dispatch(departmentAction.fetchDepartmentList({ pageNo: current, pageSize, ...rest }));
          return { data: res?.data ?? [], total: res?.totalCount ?? 0, success: true };
        }}
        columns={columns}
        scroll={{ x: 968 }}
        pagination={{ pageSize: 200, pageSizeOptions: ['200', '500', '1000'], showSizeChanger: true, showTotal: (total) => t('ui.total', { total }) }}
        search={{ labelWidth: 'auto', searchText: t('common.query'), resetText: t('common.reset') }}
        toolBarRender={() => [
          <AuthControl key="add" userInfo={userInfo} list={[{ name: t('common.add'), permission: 'department.create', type: 'primary', icon: <PlusCircleOutlined />, click: () => { setInitFromValue(null); onOpenDarw(0); } }]} type="button" />,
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
