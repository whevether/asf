import { useTranslation } from 'react-i18next';
import React, { useState, useRef } from 'react';
import { head } from 'utils/head';
import { timeToDate } from 'utils/storage';
import PropTypes from 'prop-types';
import * as postAction from 'store/actions/post';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import { BetaSchemaForm, DrawerForm, ProTable, ProDescriptions } from '@ant-design/pro-components';
import { Modal, notification, Tag } from 'antd';
import { ExclamationCircleOutlined, PlusCircleOutlined } from '@ant-design/icons';
import { AuthControl } from 'components/index';

const Index = (props) => {
  const { t } = useTranslation();
  const actionRef = useRef();
  const [showDarw, setShowDarw] = useState(false);
  const [drawType, setDrawType] = useState(0);
  const [initFromValue, setInitFromValue] = useState(null);

  head(t('ui.positions'));

  const isSuperAdmin = props?.userInfo?.roleName?.indexOf('superadmin') > -1 && props?.userInfo?.tenancyId === '1';

  const onOpenDarw = (type) => {
    if (type === 0 || type === 1) {
      setDrawType(type);
      setShowDarw(true);
    }
  };

  const onFinish = async (data) => {
    if (drawType === 0) {
      await props?.postFunc?.createPost(data);
      notification.success({ message: t('ui.added-successfully'), description: t('ui.position-added-successfully') });
      actionRef.current?.reload();
    } else if (drawType === 1) {
      data.id = initFromValue.id;
      await props?.postFunc?.modifyPost(data);
      notification.success({ message: t('ui.updated-successfully'), description: t('ui.position-updated-successfully') });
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
      title: t('ui.position-name.field'),
      dataIndex: 'name',
      valueType: 'text',
      fieldProps: { placeholder: t('ui.enter-position-name'), allowClear: true },
      formItemProps: { rules: [{ required: true, message: t('ui.position-name-is-required') }, { type: 'string', min: 2, max: 50, message: t('ui.position-name-length-2-to-50') }] },
    },
    {
      title: t('ui.sort-order'),
      dataIndex: 'sort',
      valueType: 'digit',
      fieldProps: { placeholder: t('ui.enter-tenant-sort-order'), stringMode: true, style: { width: '100%' } },
    },
    {
      title: t('ui.position-status'),
      dataIndex: 'enable',
      valueType: 'select',
      fieldProps: {
        placeholder: t('ui.select-position-status'),
        allowClear: true,
        options: [{ label: t('ui.disabled'), value: 0 }, { label: t('ui.enabled'), value: 1 }],
      },
    },
    {
      title: t('ui.position-description'),
      dataIndex: 'description',
      valueType: 'text',
      fieldProps: { placeholder: t('ui.enter-position-description'), allowClear: true },
      formItemProps: { rules: [{ type: 'string', min: 2, max: 50, message: t('ui.position-description-length-2-to-50') }] },
    },
  ];

  const list = [
    {
      name: t('ui.position-details'),
      permission: 'post.details',
      click: (data) => {
        Modal.info({
          width: '80%',
          content: (
            <ProDescriptions
              title={t('ui.position-details')} bordered column={{ xxl: 4, xl: 3, lg: 3, md: 3, sm: 2, xs: 1 }}
              columns={[
                { title: t('ui.position-name.field'), render: () => (data?.name) },
                { title: t('ui.sort-order'), render: () => (data?.sort) },
                { title: t('ui.enabled.field'), render: () => (data?.enable === 0 ? <Tag color="red">{t('ui.disabled')}</Tag> : <Tag color="success">{t('ui.enabled')}</Tag>) },
                { title: t('ui.position-description'), render: () => (data?.description) },
                { title: t('ui.created-at'), render: () => (timeToDate(data?.createTime, 'YYYY-MM-DD HH:mm:ss')) },
              ]}
            />
          ),
        });
      },
    },
    {
      name: t('common.edit'),
      permission: 'post.modify',
      click: (data) => {
        setInitFromValue({ id: data?.id, name: data?.name, sort: data?.sort, tenancyId: data?.tenancyId, description: data?.description, enable: data?.enable });
        onOpenDarw(1);
      },
    },
    {
      name: t('ui.delete-position'),
      isAction: true,
      permission: 'post.delete.[0-9]{1,100}',
      click: (data) => {
        Modal.confirm({
          title: t('ui.delete-position.field'),
          icon: <ExclamationCircleOutlined />,
          content: t('ui.deleting-this-position-is-permanent'),
          okText: t('ui.confirm'),
          cancelText: t('ui.cancel'),
          onOk: () => {
            props?.postFunc?.deletePost(data.id).then(() => {
              notification.success({ message: t('ui.deleted-successfully'), description: t('ui.position-deleted-successfully') });
              actionRef.current?.reload();
            });
          },
        });
      },
    },
  ];

  const columns = [
    { title: 'ID', dataIndex: 'id', key: 'id', width: 80, search: false },
    {
      title: t('ui.tenant'),
      dataIndex: 'tenancyId',
      width: 100,
      key: 'tenancyId',
      search: false,
      render: (_, r) => props?.tenancyList?.find((f) => f.id == r.tenancyId)?.name ?? '-',
    },
    { title: t('ui.position-name'), dataIndex: 'name', key: 'name', width: 120 },
    { title: t('ui.sort-order'), dataIndex: 'sort', key: 'sort', width: 80, search: false },
    { title: t('ui.position-description'), dataIndex: 'description', key: 'description', width: 150, search: false },
    {
      title: t('ui.status'),
      dataIndex: 'enable',
      key: 'enable',
      width: 80,
      search: false,
      render: (_, r) => (r.enable === 0 ? <Tag color="red">{t('ui.disabled')}</Tag> : <Tag color="success">{t('ui.enabled')}</Tag>),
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
      width: 150,
      fixed: 'right',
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
          const res = await props?.postFunc?.fetchPostList({ pageNo: current, pageSize, ...rest });
          return { data: res?.data ?? [], total: res?.totalCount ?? 0, success: true };
        }}
        columns={columns}
        scroll={{ x: 968 }}
        pagination={{ pageSize: 20, pageSizeOptions: ['10', '20', '50', '100'], showSizeChanger: true, showTotal: (total) => t('ui.total', { total }) }}
        search={{ labelWidth: 'auto', searchText: t('common.query'), resetText: t('common.reset') }}
        toolBarRender={() => [
          <AuthControl key="add" userInfo={props?.userInfo} list={[{ name: t('common.add'), permission: 'post.create', type: 'primary', icon: <PlusCircleOutlined />, click: () => { setInitFromValue(null); onOpenDarw(0); } }]} type="button" />,
        ]}
      />
      <DrawerForm
        title={drawType === 0 ? t('ui.add-position') : t('ui.edit-position')}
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
  postFunc: PropTypes.object,
  userInfo: PropTypes.object,
  post: PropTypes.object,
  tenancyList: PropTypes.arrayOf(Object),
};

export default connect(
  (state) => ({ userInfo: state?.common?.data, post: state?.post, tenancyList: state?.common?.tenancyList }),
  (dispatch) => ({ postFunc: bindActionCreators(postAction, dispatch) })
)(Index);
