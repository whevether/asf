import { useTranslation } from 'react-i18next';
import React, { useState, useRef } from 'react';
import { head } from 'utils/head';
import { timeToDate } from 'utils/storage';
import PropTypes from 'prop-types';
import * as countryAction from 'store/actions/country';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import { BetaSchemaForm, DrawerForm, ProTable } from '@ant-design/pro-components';
import { Modal, notification, Tag } from 'antd';
import { ExclamationCircleOutlined, PlusCircleOutlined } from '@ant-design/icons';
import { AuthControl } from 'components/index';

const Index = (props) => {
  const { t } = useTranslation();
  const actionRef = useRef();
  const loadingDetails = useRef(false);
  const [showDarw, setShowDarw] = useState(false);
  const [drawType, setDrawType] = useState(0);
  const [initFromValue, setInitFromValue] = useState(null);

  head(t('ui.countries'));

  const onOpenDarw = (type) => {
    setDrawType(type);
    setShowDarw(true);
  };

  const openDetails = async (id, type) => {
    if (loadingDetails.current) return;
    loadingDetails.current = true;
    try {
      const details = await props.countryFunc.getCountryDetails(id);
      if (!details) return;
      setInitFromValue(details);
      onOpenDarw(type);
    } catch {
      // 请求拦截器已提示失败。
    } finally {
      loadingDetails.current = false;
    }
  };

  const onFinish = async (data) => {
    if (drawType === 0) {
      await props?.countryFunc?.createCountry(data);
      notification.success({ message: t('ui.added-successfully'), description: t('ui.country-added-successfully') });
      actionRef.current?.reload();
    } else if (drawType === 1) {
      data.id = initFromValue.id;
      await props?.countryFunc?.modifyCountry(data);
      notification.success({ message: t('ui.updated-successfully'), description: t('ui.country-updated-successfully') });
      actionRef.current?.reload();
    }
  };

  const formColumns = [
    {
      title: t('ui.country-name.field'),
      dataIndex: 'name',
      valueType: 'text',
      fieldProps: { placeholder: t('ui.enter-country-name'), allowClear: true },
      formItemProps: { rules: [{ required: true, message: t('ui.country-name-is-required') }, { type: 'string', min: 2, max: 50, message: t('ui.country-name-length-2-to-50') }] },
    },
    {
      title: t('ui.country-code'),
      dataIndex: 'languageCode',
      valueType: 'text',
      fieldProps: { placeholder: t('ui.enter-country-code'), allowClear: true },
      formItemProps: { rules: [{ required: true, message: t('ui.country-code-is-required') }, { type: 'string', min: 2, max: 50, message: t('ui.country-code-length-2-to-50') }] },
    },
    {
      title: t('ui.country-status'),
      dataIndex: 'status',
      valueType: 'select',
      fieldProps: {
        placeholder: t('ui.select-country-status'),
        allowClear: true,
        options: [{ label: t('ui.disabled'), value: 0 }, { label: t('ui.enabled'), value: 1 }],
      },
    },
  ];

  const list = [
    {
      name: t('country.details'),
      permission: 'country.details',
      click: (record) => openDetails(record.id, 2),
    },
    {
      name: t('common.edit'),
      permission: 'country.modify',
      click: (record) => openDetails(record.id, 1),
    },
    {
      name: t('ui.delete-country'),
      isAction: true,
      permission: 'country.delete.[0-9]{1,100}',
      click: (data) => {
        Modal.confirm({
          title: t('ui.delete-country.field'),
          icon: <ExclamationCircleOutlined />,
          content: t('ui.deleting-this-country-is-permanent'),
          okText: t('ui.confirm'),
          cancelText: t('ui.cancel'),
          onOk: () => {
            props?.countryFunc?.deleteCountry(data.id).then(() => {
              notification.success({ message: t('ui.deleted-successfully'), description: t('ui.country-deleted-successfully') });
              actionRef.current?.reload();
            });
          },
        });
      },
    },
  ];

  const columns = [
    { title: t('ui.country-code'), dataIndex: 'languageCode', key: 'languageCode', width: 100, search: false },
    { title: t('ui.country-name'), dataIndex: 'name', key: 'name', width: 100 },
    {
      title: t('ui.country-status'),
      dataIndex: 'status',
      key: 'status',
      width: 100,
      search: false,
      render: (_, r) => {
        const statusMap = { 0: t('ui.disabled'), 1: t('ui.enabled') };
        const colorMap = { 0: 'error', 1: 'success' };
        return <Tag color={colorMap[r.status]}>{statusMap[r.status]}</Tag>;
      },
    },
    {
      title: t('ui.created-at'),
      dataIndex: 'createTime',
      width: 160,
      key: 'createTime',
      search: false,
      render: (_, r) => timeToDate(r.createTime, 'YYYY-MM-DD HH:mm:ss'),
    },
    {
      title: t('ui.updated-at'),
      dataIndex: 'updateTime',
      width: 160,
      key: 'updateTime',
      search: false,
      render: (_, r) => timeToDate(r.updateTime, 'YYYY-MM-DD HH:mm:ss'),
    },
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
          const res = await props?.countryFunc?.fetchCountryList({ pageNo: current, pageSize, ...rest });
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
            list={[{ name: t('common.add'), permission: 'country.create', type: 'primary', icon: <PlusCircleOutlined />, click: () => { setInitFromValue(null); onOpenDarw(0); } }]}
            type="button"
          />,
        ]}
      />
      <DrawerForm
        title={drawType === 2 ? t('country.details') : drawType === 0 ? t('ui.add-country') : t('ui.edit-country')}
        open={showDarw}
        layout="vertical"
        initialValues={initFromValue || {}}
        drawerProps={{ width: 720, destroyOnHidden: true }}
        onOpenChange={setShowDarw}
        onFinish={async (values) => {
          if (drawType === 2) return false;
          await onFinish(values);
          return true;
        }}
        onReset={() => setShowDarw(false)}
        submitter={drawType === 2 ? false : { searchConfig: { submitText: t('ui.ok'), resetText: t('ui.cancel') } }}
      >
        <BetaSchemaForm
          layoutType="Embed"
          submitter={false}
          columns={drawType === 2 ? formColumns.map((column) => ({ ...column, readonly: true })) : formColumns}
        />
      </DrawerForm>
    </div>
  );
};

Index.propTypes = {
  countryFunc: PropTypes.object,
  userInfo: PropTypes.object,
  country: PropTypes.object,
  tenancyList: PropTypes.arrayOf(Object),
};

export default connect(
  (state) => ({
    userInfo: state?.common?.data,
    country: state?.country,
    tenancyList: state?.common?.tenancyList,
  }),
  (dispatch) => ({ countryFunc: bindActionCreators(countryAction, dispatch) })
)(Index);
