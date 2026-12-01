import { useTranslation } from 'react-i18next';
import React, { useState, useRef } from 'react';
import { head } from 'utils/head';
import { timeToDate } from 'utils/storage';
import PropTypes from 'prop-types';
import * as departmentAction from 'store/actions/department';
import * as commonAction from 'store/actions/common';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import { BetaSchemaForm, DrawerForm, ProTable } from '@ant-design/pro-components';
import { Switch, notification, Modal } from 'antd';
import { ExclamationCircleOutlined, PlusCircleOutlined } from '@ant-design/icons';
import { AuthControl } from 'components/index';
import { useNavigate } from 'react-router';

const Index = (props) => {
  const { t } = useTranslation();
  const actionRef = useRef();
  const navigate = useNavigate();
  const [showDarw, setShowDarw] = useState(false);
  const [drawType, setDrawType] = useState(0);
  const [initFromValue, setInitFromValue] = useState(null);
  const [departmentTree, setDepartmentTree] = useState([]);
  const [roleOptions, setRoleOptions] = useState([]);

  head(t('ui.departments'));

  const isSuperAdmin = props?.userInfo?.roleName?.indexOf('superadmin') > -1 && props?.userInfo?.tenancyId === '1';

  const withTopDepartment = (list) => {
    const deps = [...(list || [])];
    if (!deps.some((item) => item.value === 0)) deps.unshift({ label: t('ui.top-level-department'), value: '0', children: [] });
    return deps;
  };

  const onOpenDarw = (type) => {
    if (type === 0) {
      props?.commonFunc?.getDepartmentList().then((res) => {
        setDrawType(0);
        setDepartmentTree(withTopDepartment(res));
        setRoleOptions([]);
        setShowDarw(true);
      });
    } else if (type === 1) {
      Promise.all([props?.commonFunc?.getRoleList(), props?.commonFunc?.getDepartmentList()]).then(([roles, deps]) => {
        setDrawType(1);
        setDepartmentTree(withTopDepartment(deps));
        setRoleOptions((roles ?? []).map((item) => ({ label: item.name, value: item.id })));
        setShowDarw(true);
      });
    } else if (type === 2) {
      props?.commonFunc?.getRoleList().then((res) => {
        setDrawType(2);
        setRoleOptions((res ?? []).map((item) => ({ label: item.name, value: item.id })));
        setShowDarw(true);
      });
    }
  };

  const onFinish = async (data) => {
    if (drawType === 0) {
      await props?.departmentFunc?.createDepartment(data);
      notification.success({ message: t('ui.added-successfully'), description: t('ui.department-added-successfully') });
      actionRef.current?.reload();
    } else if (drawType === 1) {
      data.id = initFromValue.id;
      await props?.departmentFunc?.modifyDepartment(data);
      notification.success({ message: t('ui.updated-successfully'), description: t('ui.department-updated-successfully') });
      actionRef.current?.reload();
    } else if (drawType === 2) {
      data.id = initFromValue.id;
      await props?.departmentFunc?.assignRole(data);
      notification.success({ message: t('ui.assigned-successfully'), description: t('ui.department-roles-assigned-successfully') });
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
      options: (props?.tenancyList || []).map((item) => ({ label: item.name, value: item.id })),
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
        props?.departmentFunc?.detailsDepartment({ id: data?.id }).then((res) => {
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
        props?.departmentFunc?.detailsDepartment({ id: data?.id }).then((res) => {
          setInitFromValue({ id: res?.id, ids: res?.roles?.map((m) => m.id) });
          onOpenDarw(2);
        });
      },
    },
    {
      name: t('ui.delete-department'),
      permission: 'department.delete.[0-9]{1,100}',
      click: (data) => {
        Modal.confirm({
          title: t('ui.delete-department.field'),
          icon: <ExclamationCircleOutlined />,
          content: t('ui.deleting-this-department-is-permanent-and-affects-other-users'),
          okText: t('ui.confirm'),
          cancelText: t('ui.cancel'),
          onOk: () => {
            props?.departmentFunc?.deleteDepartment(data?.id).then(() => {
              notification.success({ message: t('ui.deleted-successfully'), description: t('ui.department-deleted-successfully') });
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
      render: (_, r) => props?.tenancyList?.find((f) => f.id == r.tenancyId)?.name ?? '-',
    },
    {
      title: t('ui.department-status'),
      dataIndex: 'enable',
      width: 100,
      key: 'enable',
      search: false,
      render: (_, record) => {
        const mapStatus = { 0: t('ui.disabled'), 1: t('ui.enabled') };
        return props?.userInfo?.actions?.includes('department.modifystatus') ? (
          <Switch
            checked={Boolean(record.enable)}
            checkedChildren={t('ui.enabled')}
            unCheckedChildren={t('ui.disabled')}
            onChange={(e) => {
              props?.departmentFunc?.modifyStatus({ id: record?.id, status: Number(e) }).then(() => {
                notification.success({ message: t('ui.updated-successfully'), description: t('ui.department-status-updated-successfully') });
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
      render: (_, record) => <AuthControl userInfo={props?.userInfo} list={list} record={record} type="menu" />,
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
          const res = await props?.departmentFunc?.fetchDepartmentList({ pageNo: current, pageSize, ...rest });
          return { data: res?.data ?? [], total: res?.totalCount ?? 0, success: true };
        }}
        columns={columns}
        scroll={{ x: 968 }}
        pagination={{ pageSize: 200, pageSizeOptions: ['200', '500', '1000'], showSizeChanger: true, showTotal: (total) => t('ui.total', { total }) }}
        search={{ labelWidth: 'auto', searchText: t('common.query'), resetText: t('common.reset') }}
        toolBarRender={() => [
          <AuthControl key="add" userInfo={props?.userInfo} list={[{ name: t('common.add'), permission: 'department.create', type: 'primary', icon: <PlusCircleOutlined />, click: () => { setInitFromValue(null); onOpenDarw(0); } }]} type="button" />,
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
  departmentFunc: PropTypes.object,
  commonFunc: PropTypes.object,
  userInfo: PropTypes.object,
  department: PropTypes.object,
  tenancyList: PropTypes.arrayOf(Object),
};

export default connect(
  (state) => ({ userInfo: state?.common?.data, department: state?.department, tenancyList: state?.common?.tenancyList }),
  (dispatch) => ({
    departmentFunc: bindActionCreators(departmentAction, dispatch),
    commonFunc: bindActionCreators(commonAction, dispatch),
  })
)(Index);
