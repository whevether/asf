import { useTranslation } from 'react-i18next';
import React, { useState, useRef } from 'react';
import { head } from 'utils/head';
import { timeToDate } from 'utils/storage';
import PropTypes from 'prop-types';
import * as dictionaryAction from 'store/actions/dictionary';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import { BetaSchemaForm, DrawerForm, ProTable } from '@ant-design/pro-components';
import { Modal, notification } from 'antd';
import { ExclamationCircleOutlined, PlusCircleOutlined } from '@ant-design/icons';
import { AuthControl } from 'components/index';

const Index = (props) => {
  const { t } = useTranslation();
  const actionRef = useRef();
  const [showDarw, setShowDarw] = useState(false);
  const [drawType, setDrawType] = useState(0);
  const [initFromValue, setInitFromValue] = useState(null);

  head(t('ui.dictionary'));

  const isSuperAdmin = props?.userInfo?.roleName?.indexOf('superadmin') > -1 && props?.userInfo?.tenancyId === '1';

  const onOpenDarw = (type) => {
    if (type === 0 || type === 1) {
      setDrawType(type);
      setShowDarw(true);
    }
  };

  const onFinish = async (data) => {
    if (drawType === 0) {
      await props?.dictionaryFunc?.createDictionary(data);
      notification.success({ message: t('ui.added-successfully'), description: t('ui.dictionary-added-successfully') });
      actionRef.current?.reload();
    } else if (drawType === 1) {
      data.id = initFromValue.id;
      await props?.dictionaryFunc?.modifyDictionary(data);
      notification.success({ message: t('ui.updated-successfully'), description: t('ui.dictionary-updated-successfully') });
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
      title: t('ui.member-country'),
      dataIndex: 'countryCode',
      valueType: 'select',
      fieldProps: {
        placeholder: t('ui.select-member-country'),
        allowClear: true,
        options: (props?.countryList || []).map((item) => ({ label: item.name, value: item.id })),
      },
      formItemProps: { rules: [{ required: true, message: t('ui.member-country-is-required') }] },
    },
    {
      title: t('ui.dictionary-name.field'),
      dataIndex: 'name',
      valueType: 'text',
      fieldProps: { placeholder: t('ui.enter-dictionary-name'), allowClear: true },
      formItemProps: { rules: [{ required: true, message: t('ui.dictionary-name-is-required') }, { type: 'string', min: 2, max: 50, message: t('ui.dictionary-name-length-2-to-50') }] },
    },
    {
      title: t('ui.dictionary-key'),
      dataIndex: 'key',
      valueType: 'text',
      fieldProps: { placeholder: t('ui.enter-dictionary-key'), allowClear: true },
      formItemProps: { rules: [{ required: true, message: t('ui.dictionary-key-is-required') }, { type: 'string', min: 2, max: 50, message: t('ui.dictionary-key-length-2-to-50') }] },
    },
    {
      title: t('ui.dictionary-value'),
      dataIndex: 'value',
      valueType: 'text',
      fieldProps: { placeholder: t('ui.enter-dictionary-value'), allowClear: true },
      formItemProps: { rules: [{ required: true, message: t('ui.dictionary-value-is-required') }, { type: 'string', min: 2, max: 50, message: t('ui.dictionary-value-length-2-to-50') }] },
    },
    {
      title: t('ui.dictionary-code'),
      dataIndex: 'code',
      valueType: 'text',
      fieldProps: { placeholder: t('ui.enter-dictionary-code'), allowClear: true },
      formItemProps: { rules: [{ required: true, message: t('ui.dictionary-code-is-required') }, { type: 'string', min: 2, max: 50, message: t('ui.dictionary-code-length-2-to-50') }] },
    },
    {
      title: t('ui.dictionary-configuration'),
      dataIndex: 'option',
      valueType: 'text',
      fieldProps: { placeholder: t('ui.enter-dictionary-configuration'), allowClear: true },
    },
  ];

  const request = async (params) => {
    const { current, pageSize, ...rest } = params || {};
    const res = await props?.dictionaryFunc?.fetchDictionaryList({ pageNo: current, pageSize, ...rest });
    return { data: res?.data ?? [], total: res?.totalCount ?? 0, success: true };
  };

  const list = [
    {
      name: t('common.edit'),
      permission: 'dictionary.modify',
      click: (data) => {
        setInitFromValue({
          id: data?.id,
          name: data?.name,
          key: data?.key,
          tenancyId: data?.tenancyId,
          value: data?.value,
        });
        onOpenDarw(1);
      },
    },
    {
      name: t('ui.delete-dictionary'),
      isAction: true,
      permission: 'dictionary.delete.[0-9]{1,100}',
      click: (data) => {
        Modal.confirm({
          title: t('ui.delete-dictionary.field'),
          icon: <ExclamationCircleOutlined />,
          content: t('ui.deleting-this-dictionary-is-permanent'),
          okText: t('ui.confirm'),
          cancelText: t('ui.cancel'),
          onOk: () => {
            props?.dictionaryFunc?.deleteDictionary(data.id).then(() => {
              notification.success({ message: t('ui.deleted-successfully'), description: t('ui.dictionary-deleted-successfully') });
              actionRef.current?.reload();
            });
          },
        });
      },
    },
  ];

  const columns = [
    { title: 'ID', dataIndex: 'id', key: 'id', width: 100, search: false },
    {
      title: t('ui.tenant'),
      dataIndex: 'tenancyId',
      width: 100,
      key: 'tenancyId',
      search: false,
      render: (_, record) => {
        const t = props?.tenancyList?.find((f) => f.id == record.tenancyId);
        return t?.name ?? '-';
      },
    },
    { title: t('ui.dictionary-name'), dataIndex: 'name', key: 'name', width: 100 },
    { title: t('ui.key'), dataIndex: 'key', key: 'key', width: 100, search: false },
    { title: t('ui.value'), dataIndex: 'value', key: 'value', width: 100, search: false },
    {
      title: t('ui.created-at'),
      dataIndex: 'createTime',
      width: 160,
      key: 'createTime',
      search: false,
      render: (_, record) => timeToDate(record.createTime, 'YYYY-MM-DD HH:mm:ss'),
    },
    {
      title: t('common.action'),
      key: 'action',
      width: 120,
      fixed: 'right',
      search: false,
      render: (_, record) => <AuthControl userInfo={props?.userInfo} list={list} record={record} type="menu" />,
    },
  ];

  const mapTitle = { 0: t('ui.add-dictionary'), 1: t('ui.edit-dictionary') };

  return (
    <div>
      <ProTable
        actionRef={actionRef}
        rowKey="id"
        request={request}
        columns={columns}
        scroll={{ x: 968 }}
        pagination={{ pageSize: 20, pageSizeOptions: ['10', '20', '50', '100'], showSizeChanger: true, showTotal: (total) => t('ui.total', { total }) }}
        search={{ labelWidth: 'auto', searchText: t('common.query'), resetText: t('common.reset') }}
        toolBarRender={() => [
          <AuthControl
            key="add"
            userInfo={props?.userInfo}
            list={[{ name: t('common.add'), permission: 'dictionary.create', type: 'primary', icon: <PlusCircleOutlined />, click: () => { setInitFromValue(null); onOpenDarw(0); } }]}
            type="button"
          />,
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
  dictionaryFunc: PropTypes.object,
  userInfo: PropTypes.object,
  dictionary: PropTypes.object,
  tenancyList: PropTypes.arrayOf(Object),
  countryList: PropTypes.arrayOf(Object),
};

export default connect(
  (state) => ({
    userInfo: state?.common?.data,
    dictionary: state?.dictionary,
    countryList: state?.common?.countryList,
    tenancyList: state?.common?.tenancyList,
  }),
  (dispatch) => ({ dictionaryFunc: bindActionCreators(dictionaryAction, dispatch) })
)(Index);
