import { useTranslation } from 'react-i18next';
import React, { useState, useRef } from 'react';
import { head } from 'utils/head';
import { timeToDate } from 'utils/storage';
import PropTypes from 'prop-types';
import * as accountAction from 'store/actions/account';
import * as commonAction from 'store/actions/common';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import { notification, Switch, Modal, Upload, Image, Tooltip } from 'antd';
import { ExclamationCircleOutlined, InboxOutlined, PlusCircleOutlined, DeleteOutlined } from '@ant-design/icons';
import { BetaSchemaForm, DrawerForm, ProTable } from '@ant-design/pro-components';
import { AuthControl } from 'components/index';
import { useNavigate } from 'react-router';

const MODIFY_USERNAME = 9;

const Index = (props) => {
  const { t } = useTranslation();
  const actionRef = useRef();
  const [showDarw, setShowDarw] = useState(false);
  const [drawType, setDrawType] = useState(0);
  const [initFromValue, setInitFromValue] = useState(null);
  const [departmentTree, setDepartmentTree] = useState([]);
  const [postOptions, setPostOptions] = useState([]);
  const [roleOptions, setRoleOptions] = useState([]);
  const [account, setAccount] = useState(null);
  const navigate = useNavigate();

  head(t('ui.accounts'));

  const hasSuperAdminRole = props?.userInfo?.roleName?.split(',').includes('superadmin');
  const isSuperAdmin = hasSuperAdminRole && props?.userInfo?.tenancyId === '1';
  const toOptions = (list) => (list || []).map((item) => ({ label: item.name, value: item.id }));

  const onOpenDarw = (type) => {
    if (type === 0 || type === 1) {
      Promise.all([props?.commonFunc?.getDepartmentList(), props?.commonFunc?.getPostList()])
        .then(res => {
          setDepartmentTree(res[0] || []);
          setPostOptions(toOptions(res[1]));
          setDrawType(type);
          setShowDarw(true);
        });
    } else if (type === 2) {
      props?.commonFunc?.getRoleList().then(res => {
        setRoleOptions(toOptions(res));
        setDrawType(type);
        setShowDarw(true);
      });
    } else if (type === 3) {
      props?.commonFunc?.getDepartmentList().then(res => {
        setDepartmentTree(res || []);
        setDrawType(type);
        setShowDarw(true);
      });
    } else if (type === 4) {
      props?.commonFunc?.getPostList().then(res => {
        setPostOptions(toOptions(res));
        setDrawType(type);
        setShowDarw(true);
      });
    } else if (type === 5 || type === 6 || type === 7 || type === MODIFY_USERNAME) {
      setDrawType(type);
      setShowDarw(true);
    }
  };

  const onFinish = async (data) => {
    if (drawType === 0) {
      data.departmentId = data.departmentId?.slice(-1)[0];
      await props?.accountFunc?.createAccount(data);
      notification.success({ message: t('ui.added-successfully'), description: t('ui.account-added-successfully') });
      actionRef.current?.reload();
    } else if (drawType === 1) {
      data.departmentId = data.departmentId?.slice(-1)[0];
      data.id = initFromValue.id;
      await props?.accountFunc?.modifyAccount(data);
      notification.success({ message: t('ui.updated-successfully'), description: t('ui.account-updated-successfully') });
      actionRef.current?.reload();
    } else if (drawType === 2) {
      data.id = initFromValue.id;
      await props?.accountFunc?.assignAccountRole(data);
      notification.success({ message: t('ui.assign-role'), description: t('ui.role-assigned-successfully') });
      actionRef.current?.reload();
    } else if (drawType === 3) {
      data.id = initFromValue.id;
      data.departmentId = data.departmentId?.slice(-1)[0];
      await props?.accountFunc?.assignAccountDepartment(data);
      notification.success({ message: t('ui.assign-department'), description: t('ui.department-assigned-successfully') });
      actionRef.current?.reload();
    } else if (drawType === 4) {
      data.id = initFromValue.id;
      await props?.accountFunc?.assignAccountPost(data);
      notification.success({ message: t('ui.assign-position'), description: t('ui.position-assigned-successfully') });
      actionRef.current?.reload();
    } else if (drawType === 5) {
      data.id = initFromValue.id;
      await props?.accountFunc?.resetAccountPassword(data);
      notification.success({ message: t('ui.edit-password'), description: t('ui.password-updated-successfully') });
      actionRef.current?.reload();
    } else if (drawType === 6) {
      data.id = initFromValue.id;
      await props?.accountFunc?.modifyAccountTelPhone(data);
      notification.success({ message: t('ui.edit-phone'), description: t('ui.phone-updated-successfully') });
      actionRef.current?.reload();
    } else if (drawType === 7) {
      data.id = initFromValue.id;
      await props?.accountFunc?.modifyAccountEmail(data);
      notification.success({ message: t('ui.change-email'), description: t('ui.email-updated-successfully') });
      actionRef.current?.reload();
    } else if (drawType === MODIFY_USERNAME) {
      await props.accountFunc.modifyAccountUsername({ id: initFromValue.id, userName: data.userName.trim() });
      notification.success({ message: t('account.username.updated') });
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
  const accountColumns = [
    {
      title: t('ui.department.field'),
      dataIndex: 'departmentId',
      valueType: 'cascader',
      fieldProps: { placeholder: t('ui.select-department'), allowClear: true, changeOnSelect: true, options: departmentTree },
      formItemProps: { rules: [{ required: true, message: t('ui.department-is-required') }] },
    },
    {
      title: t('ui.position'),
      dataIndex: 'postId',
      valueType: 'select',
      fieldProps: { mode: 'multiple', placeholder: t('ui.select-position'), allowClear: true, options: postOptions },
      formItemProps: { rules: [{ required: true, message: t('ui.position-is-required') }] },
    },
    {
      title: t('account.username'),
      dataIndex: 'username',
      valueType: 'text',
      fieldProps: { placeholder: t('ui.enter-username'), allowClear: true },
      formItemProps: { rules: [{ required: true, message: t('account.username.required') }, { type: 'string', min: 2, max: 50, message: t('ui.username-length-2-to-50') }] },
    },
    {
      title: t('ui.password'),
      dataIndex: 'password',
      valueType: 'password',
      fieldProps: { placeholder: t('ui.enter-account-password'), allowClear: true },
      formItemProps: { rules: [{ required: true, message: t('ui.account-password-is-required') }, { type: 'string', min: 2, max: 50, message: t('ui.account-password-length-2-to-50') }] },
    },
    {
      title: t('ui.display-name'),
      dataIndex: 'name',
      valueType: 'text',
      fieldProps: { placeholder: t('ui.enter-display-name'), allowClear: true },
      formItemProps: { rules: [{ required: true, message: t('ui.display-name-is-required') }, { type: 'string', min: 2, max: 50, message: t('ui.display-name-length-2-to-50') }] },
    },
    {
      title: t('ui.account-status'),
      dataIndex: 'status',
      valueType: 'select',
      fieldProps: {
        placeholder: t('ui.select-account-status'),
        allowClear: true,
        options: [{ label: t('ui.disabled'), value: 0 }, { label: t('ui.enabled'), value: 1 }],
      },
      formItemProps: { rules: [{ required: true, message: t('ui.account-status-is-required') }] },
    },
    {
      title: t('ui.gender'),
      dataIndex: 'sex',
      valueType: 'select',
      fieldProps: {
        placeholder: t('ui.select-gender'),
        allowClear: true,
        options: [{ label: t('ui.unknown'), value: 0 }, { label: t('ui.male'), value: 1 }, { label: t('ui.female'), value: 2 }],
      },
      formItemProps: { rules: [{ required: true, message: t('ui.gender-is-required') }] },
    },
    {
      title: t('ui.phone-number'),
      dataIndex: 'telphone',
      valueType: 'text',
      fieldProps: { placeholder: t('ui.enter-phone-number'), allowClear: true },
      formItemProps: { rules: [{ type: 'string', pattern: /^1[0-9]{10}$/, message: t('ui.enter-a-valid-phone-number') }] },
    },
    {
      title: t('ui.email-address'),
      dataIndex: 'email',
      valueType: 'text',
      fieldProps: { placeholder: t('ui.enter-email-address'), allowClear: true },
      formItemProps: { rules: [{ type: 'string', pattern: /^[-\w+]+(?:\.[-\w]+)*@[-a-z0-9]+(?:\.[a-z0-9]+)*(?:\.[a-z]{2,})$/, message: t('ui.enter-a-valid-email-address.field') }] },
    },
  ];
  const formColumns = drawType === MODIFY_USERNAME
    ? [{
      title: t('account.username'),
      dataIndex: 'userName',
      valueType: 'text',
      fieldProps: { maxLength: 32 },
      formItemProps: {
        rules: [{ required: true, whitespace: true, message: t('account.username.required') }],
      },
    }]
    : (drawType === 0 || drawType === 1)
    ? [...(isSuperAdmin ? [tenancyColumn] : []), ...accountColumns]
    : drawType === 2
      ? [{
        title: t('ui.assign-role'),
        dataIndex: 'ids',
        valueType: 'select',
        fieldProps: { mode: 'multiple', placeholder: t('ui.select-role'), allowClear: true, options: roleOptions },
        formItemProps: { rules: [{ required: true, message: t('ui.role-is-required') }] },
      }]
      : drawType === 3
        ? [{
          title: t('ui.assign-department'),
          dataIndex: 'departmentId',
          valueType: 'cascader',
          fieldProps: { placeholder: t('ui.select-department'), allowClear: true, changeOnSelect: true, options: departmentTree },
          formItemProps: { rules: [{ required: true, message: t('ui.department-is-required') }] },
        }]
        : drawType === 4
          ? [{
            title: t('ui.assign-position'),
            dataIndex: 'ids',
            valueType: 'select',
            fieldProps: { mode: 'multiple', placeholder: t('ui.select-position'), allowClear: true, options: postOptions },
            formItemProps: { rules: [{ required: true, message: t('ui.position-is-required') }] },
          }]
          : drawType === 5
            ? [{
              title: t('ui.password'),
              dataIndex: 'password',
              valueType: 'password',
              fieldProps: { placeholder: t('ui.enter-account-password'), allowClear: true },
              formItemProps: { rules: [{ required: true, message: t('ui.account-password-is-required') }, { type: 'string', min: 2, max: 50, message: t('ui.account-password-length-2-to-50') }] },
            }]
            : drawType === 6
              ? [{
                title: t('ui.phone-number'),
                dataIndex: 'telphone',
                valueType: 'text',
                fieldProps: { placeholder: t('ui.enter-phone-number') },
                formItemProps: { rules: [{ type: 'string', pattern: /^1[0-9]{10}$/, message: t('ui.enter-a-valid-phone-number') }] },
              }]
              : [{
                title: t('ui.email-address'),
                dataIndex: 'email',
                valueType: 'text',
                fieldProps: { placeholder: t('ui.enter-email-address'), allowClear: true },
                formItemProps: { rules: [{ type: 'string', pattern: /^[-\w+]+(?:\.[-\w]+)*@[-a-z0-9]+(?:\.[a-z0-9]+)*(?:\.[a-z]{2,})$/, message: t('ui.enter-a-valid-email-address.field') }] },
              }];

  const list = [
    { name: t('ui.account-details'), permission: 'account.details', click: (data) => navigate(`/control/account/details?id=${data?.id}`) },
    {
      name: t('common.edit'),
      permission: 'account.modify',
      click: (data) => {
        setInitFromValue({
          id: data?.id,
          tenancyId: data?.tenancyId,
          status: data?.status,
          postId: data?.posts?.map(m => m.id),
          departmentId: data?.department ? [data?.department?.pid, data?.department?.id] : undefined,
          username: data?.username,
          password: data?.password,
          telphone: data?.telPhone?.replace('86+', ''),
          email: data?.email,
          name: data?.name,
          sex: data?.sex
        });
        onOpenDarw(1);
      }
    },
    {
      name: t('ui.assign-account-roles'),
      permission: 'account.assignrole',
      click: (data) => {
        setInitFromValue({ id: data?.id, ids: data?.roles?.map(s => s.id) });
        onOpenDarw(2);
      }
    },
    {
      name: t('ui.assign-account-department'),
      permission: 'account.assigndepartment',
      click: (data) => {
        setInitFromValue({ id: data?.id, departmentId: data?.department ? [data?.department?.pid, data?.department?.id] : undefined });
        onOpenDarw(3);
      }
    },
    {
      name: t('ui.assign-account-positions'),
      permission: 'account.assignpost',
      click: (data) => {
        setInitFromValue({ id: data?.id, ids: data?.posts?.map(s => s.id) });
        onOpenDarw(4);
      }
    },
    {
      name: t('ui.delete-account'),
      permission: 'account.delete.[0-9]{1,100}',
      click: (data) => {
        Modal.confirm({
          title: t('ui.delete-this-user'),
          icon: <ExclamationCircleOutlined />,
          content: t('ui.deleting-this-user-also-removes-related-data'),
          okText: t('ui.confirm'),
          cancelText: t('ui.cancel'),
          onOk: () => {
            props?.accountFunc?.deleteAccount(data?.id).then(() => {
              notification.success({ message: t('ui.deleted-successfully'), description: t('ui.user-deleted-successfully') });
              actionRef.current?.reload();
            });
          }
        });
      }
    },
    ...(hasSuperAdminRole ? [{
      name: t('account.username.modify'),
      permission: 'account.modifyusername',
      click: (record) => {
        setInitFromValue({ id: record.id, userName: record.username });
        onOpenDarw(MODIFY_USERNAME);
      },
    }] : []),
    { name: t('ui.edit-account-password'), permission: 'account.resetpassword', click: (data) => { setInitFromValue({ id: data?.id }); onOpenDarw(5); } },
    { name: t('ui.edit-account-phone-number'), permission: 'account.modifytelphone', click: (data) => { setInitFromValue({ id: data?.id, telphone: data?.telPhone?.replace('86+', '') }); onOpenDarw(6); } },
    { name: t('ui.edit-account-email'), permission: 'account.modifyemail', click: (data) => { setInitFromValue({ id: data?.id, email: data?.email }); onOpenDarw(7); } },
    { name: t('ui.edit-account-avatar'), permission: 'account.modifyavatar', click: (data) => setAccount(data) }
  ];

  const columns = [
    { title: t('ui.account-id'), dataIndex: 'id', key: 'id', fixed: 'left', width: 100, search: false },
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
    {
      title: t('ui.account-avatar'),
      dataIndex: 'avatar',
      key: 'avatar',
      width: 80,
      search: false,
      render: (text) => text ? <img src={decodeURIComponent(text)} alt="" style={{ width: 40, height: 40, borderRadius: '50%', objectFit: 'cover' }} crossOrigin="anonymous" /> : '-'
    },
    { title: t('ui.display-name.field'), dataIndex: 'name', width: 100, key: 'name', search: false },
    { title: t('account.username'), dataIndex: 'username', key: 'username', width: 100 },
    { title: t('ui.phone-number'), dataIndex: 'telphone', key: 'telphone', width: 110, hideInTable: true },
    { title: t('ui.phone-number'), dataIndex: 'telPhone', key: 'telPhone', width: 110, search: false },
    { title: t('ui.email'), dataIndex: 'email', key: 'email', width: 140 },
    {
      title: t('ui.gender'),
      dataIndex: 'sex',
      key: 'sex',
      width: 60,
      valueType: 'select',
      valueEnum: { 0: { text: t('ui.unknown') }, 1: { text: t('ui.male') }, 2: { text: t('ui.female') } }
    },
    {
      title: t('ui.status'),
      dataIndex: 'status',
      width: 80,
      key: 'status',
      valueType: 'select',
      valueEnum: { 0: { text: t('ui.disabled') }, 1: { text: t('ui.enabled') } },
      render: (text, record) => {
        let statusMap = { 0: t('ui.disabled'), 1: t('ui.enabled') };
        return props?.userInfo?.actions?.includes('account.modifystatus') ? (
          <Switch
            checked={Boolean(text)}
            checkedChildren={t('ui.enabled')}
            unCheckedChildren={t('ui.disabled')}
            onChange={(e) => {
              props?.accountFunc?.modifyAccountStatus({ id: record?.id, status: Number(e) }).then(() => {
                notification.success({ message: t('ui.updated-successfully'), description: t('ui.account-status-updated-successfully') });
                actionRef.current?.reload();
              });
            }}
          />
        ) : statusMap[text];
      }
    },
    { title: t('ui.login-ip'), dataIndex: 'loginIp', key: 'loginIp', width: 100, search: false },
    { title: t('ui.login-location'), dataIndex: 'loginLocation', key: 'loginLocation', width: 100, search: false },
    {
      title: t('ui.department'),
      dataIndex: ['department', 'name'],
      width: 100,
      key: 'department',
      search: false,
      render: (_, r) => <span>{r?.department?.name}</span>
    },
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

  const mapDrawTitle = {
    0: t('ui.add-account'),
    1: t('ui.edit-account'),
    2: t('ui.assign-account-roles'),
    3: t('ui.assign-account-department'),
    4: t('ui.assign-account-positions'),
    5: t('ui.edit-account-password'),
    6: t('ui.edit-account-phone-number'),
    7: t('ui.edit-account-email'),
    [MODIFY_USERNAME]: t('account.username.modify')
  };

  return (
    <div>
      <ProTable
        actionRef={actionRef}
        rowKey="id"
        request={async (params) => {
          const { current, pageSize, ...rest } = params || {};
          const res = await props?.accountFunc?.fetchAccountList({ pageNo: current, pageSize, ...rest });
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
            list={[{ name: t('common.add'), permission: 'account.create', type: 'primary', icon: <PlusCircleOutlined />, click: () => { setInitFromValue(null); onOpenDarw(0); } }]}
            type="button"
          />
        ]}
      />
      <DrawerForm
        title={mapDrawTitle[drawType]}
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
      <Modal title={t('ui.edit-avatar')} open={!!account} closable onCancel={() => setAccount(null)} onOk={() => setAccount(null)} footer={null}>
        {account?.avatar && (
          <div className="remove-avatar">
            <Tooltip title={t('ui.delete')}>
              <DeleteOutlined style={{ fontSize: 22 }} onClick={() => setAccount({ ...account, avatar: null })} />
            </Tooltip>
            <Image width="100%" src={account?.avatar} />
          </div>
        )}
        {account && !account?.avatar && (
          <Upload.Dragger
            name="files"
            customRequest={(obj) => {
              let formData = new FormData();
              formData.append('file', obj.file);
              formData.append('type', 'avatar');
              props?.commonFunc?.upload(formData).then(res => {
                if (!res?.length) {
                  notification.error({ message: t('ui.select-an-avatar-to-upload') });
                  return;
                }
                props?.accountFunc?.modifyAccountAvatar({ id: account?.id, avatar: res[0]?.url }).then(() => {
                  actionRef.current?.reload();
                  setAccount(null);
                });
              });
            }}
            beforeUpload={(file) => {
              const isImg = ['image/png', 'image/jpg', 'image/jpeg', 'image/gif', 'image/svg+xml'].includes(file.type);
              if (!isImg) notification.error({ message: t('ui.only-image-files-are-allowed') });
              return isImg;
            }}
            accept="image/*"
          >
            <p className="ant-upload-drag-icon"><InboxOutlined /></p>
            <p className="ant-upload-text">{t('ui.click-or-drag-a-file-here-to-upload')}</p>
          </Upload.Dragger>
        )}
      </Modal>
    </div>
  );
};

Index.propTypes = {
  accountFunc: PropTypes.object,
  commonFunc: PropTypes.object,
  account: PropTypes.object,
  tenancyList: PropTypes.arrayOf(Object),
  userInfo: PropTypes.object
};

export default connect(
  state => ({ account: state?.account, userInfo: state?.common?.data, tenancyList: state?.common?.tenancyList }),
  dispatch => ({
    accountFunc: bindActionCreators(accountAction, dispatch),
    commonFunc: bindActionCreators(commonAction, dispatch)
  })
)(Index);
