import { useTranslation } from 'react-i18next';
import React, { useState, useRef } from 'react';
import { head } from 'utils/head';
import { initI18n } from 'utils/i18n';
import PropTypes from 'prop-types';
import * as translateAction from 'store/actions/translate';
import * as commonAction from 'store/actions/common';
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

  head(t('ui.translations.field'));

  const isSuperAdmin = props?.userInfo?.roleName?.indexOf('superadmin') > -1 && props?.userInfo?.tenancyId === '1';

  const onOpenDarw = (type) => {
    if (type === 0 || type === 1) {
      setDrawType(type);
      setShowDarw(true);
    }
  };

  const reloadTranslations = () => {
    props.commonFunc.getTranslatetList().then(initI18n).catch(() => {});
  };

  const onFinish = async (data) => {
    if (drawType === 0) {
      await props?.translateFunc?.createTranslate(data);
      reloadTranslations();
      notification.success({ message: t('ui.added-successfully'), description: t('ui.translation-added-successfully') });
      actionRef.current?.reload();
    } else if (drawType === 1) {
      data.id = initFromValue.id;
      await props?.translateFunc?.modifyTranslate(data);
      reloadTranslations();
      notification.success({ message: t('ui.updated-successfully'), description: t('ui.translation-updated-successfully') });
      actionRef.current?.reload();
    }
  };

  const formColumns = [
    {
      title: t('ui.language'),
      dataIndex: 'countryCode',
      valueType: 'select',
      fieldProps: {
        placeholder: t('ui.select-language'),
        allowClear: true,
        options: [{ label: t('ui.language.chinese'), value: 'CN' }, { label: t('ui.language.english'), value: 'EN' }],
      },
      formItemProps: { rules: [{ required: true, message: t('ui.language-is-required') }] },
    },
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
      title: t('ui.translation-name.field'),
      dataIndex: 'name',
      valueType: 'text',
      fieldProps: { placeholder: t('ui.enter-translation-name'), allowClear: true },
      formItemProps: { rules: [{ required: true, message: t('ui.translation-name-is-required') }, { type: 'string', min: 2, max: 50, message: t('ui.translation-name-length-2-to-50') }] },
    },
    {
      title: t('ui.translation-key'),
      dataIndex: 'key',
      valueType: 'text',
      fieldProps: { placeholder: t('ui.enter-translation-key'), allowClear: true },
      formItemProps: { rules: [{ required: true, message: t('ui.translation-key-is-required') }, { type: 'string', min: 2, max: 500, message: t('ui.translation-key-length-2-to-500') }] },
    },
    {
      title: t('ui.translation-value'),
      dataIndex: 'value',
      valueType: 'text',
      fieldProps: { placeholder: t('ui.enter-translation-value'), allowClear: true },
      formItemProps: { rules: [{ required: true, message: t('ui.translation-value-is-required') }, { type: 'string', max: 5000, message: t('ui.translation-value-max-length') }] },
    },
    {
      title: t('ui.admin-translation'),
      dataIndex: 'isAdmin',
      valueType: 'select',
      fieldProps: {
        placeholder: t('ui.select-admin-translation'),
        allowClear: true,
        options: [{ label: t('ui.no'), value: 0 }, { label: t('ui.yes'), value: 1 }],
      },
    },
  ];

  const list = [
    {
      name: t('common.edit'),
      permission: 'translate.modify',
      click: (data) => {
        setInitFromValue({ ...data, key: data.keys });
        onOpenDarw(1);
      },
    },
    {
      name: t('ui.delete-translation'),
      isAction: true,
      permission: 'translate.delete.[0-9]{1,100}',
      click: (data) => {
        Modal.confirm({
          title: t('ui.delete-translation.field'),
          icon: <ExclamationCircleOutlined />,
          content: t('ui.deleting-this-translation-is-permanent'),
          okText: t('ui.confirm'),
          cancelText: t('ui.cancel'),
          onOk: () => {
            props?.translateFunc?.deleteTranslate(data.id).then(() => {
              reloadTranslations();
              notification.success({ message: t('ui.deleted-successfully'), description: t('ui.translation-deleted-successfully') });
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
    { title: t('ui.language-code'), dataIndex: 'countryCode', key: 'countryCode', width: 100, search: false },
    {
      title: t('ui.admin-translation'),
      dataIndex: 'isAdmin',
      key: 'isAdmin',
      width: 100,
      search: false,
      render: (_, r) => (r.isAdmin === 1 ? t('ui.yes') : t('ui.no')),
    },
    { title: t('ui.translation-name'), dataIndex: 'name', key: 'name', width: 120 },
    { title: t('ui.key'), dataIndex: 'keys', key: 'keys', width: 120, search: false },
    { title: t('ui.value'), dataIndex: 'value', key: 'value', width: 150, search: false },
    {
      title: t('common.action'),
      key: 'action',
      fixed: 'right',
      width: 120,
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
          const res = await props?.translateFunc?.fetchTranslateList({ pageNo: current, pageSize, ...rest });
          return { data: res?.data ?? [], total: res?.totalCount ?? 0, success: true };
        }}
        columns={columns}
        scroll={{ x: 968 }}
        pagination={{ pageSize: 20, pageSizeOptions: ['10', '20', '50', '100'], showSizeChanger: true, showTotal: (total) => t('ui.total', { total }) }}
        search={{ labelWidth: 'auto', searchText: t('common.query'), resetText: t('common.reset') }}
        toolBarRender={() => [
          <AuthControl key="add" userInfo={props?.userInfo} list={[{ name: t('common.add'), permission: 'translate.create', type: 'primary', icon: <PlusCircleOutlined />, click: () => { setInitFromValue(null); onOpenDarw(0); } }]} type="button" />,
        ]}
      />
      <DrawerForm
        title={drawType === 0 ? t('ui.add-translation') : t('ui.edit-translation')}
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
  translateFunc: PropTypes.object,
  commonFunc: PropTypes.object,
  userInfo: PropTypes.object,
  translate: PropTypes.object,
  tenancyList: PropTypes.arrayOf(Object),
};

export default connect(
  (state) => ({
    userInfo: state?.common?.data,
    translate: state?.translate,
    tenancyList: state?.common?.tenancyList,
  }),
  (dispatch) => ({
    translateFunc: bindActionCreators(translateAction, dispatch),
    commonFunc: bindActionCreators(commonAction, dispatch),
  })
)(Index);
