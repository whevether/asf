import { useTranslation } from 'react-i18next';
import React, { useState, useRef } from 'react';
import { head } from 'utils/head';
import { timeToDate } from 'utils/storage';
import PropTypes from 'prop-types';
import * as audioAction from 'store/actions/audio';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import { ProTable } from '@ant-design/pro-components';
import { notification } from 'antd';
import { CloudSyncOutlined } from '@ant-design/icons';
import { AuthControl } from 'components/index';

const LogsList = (props) => {
  const { t } = useTranslation();
  const actionRef = useRef();
  const [selectedRowKeys, setSelectedRowKeys] = useState([]);

  head(t('ui.audit-logs'));

  const list = [
    {
      name: t('ui.delete-log'),
      isAction: true,
      permission: 'audio.deletelog',
      click: (data) => {
        props?.audioFunc?.deleteAudio({ ids: [data.key] }).then(() => {
          notification.success({ message: t('ui.deleted-successfully'), description: t('ui.log-deleted-successfully') });
          actionRef.current?.reload();
        });
      },
    },
  ];

  const columns = [
    { title: t('ui.log-id'), dataIndex: 'id', key: 'id', width: 80, search: false },
    {
      title: t('ui.log-type'),
      dataIndex: 'logType',
      key: 'logType',
      width: 100,
      valueType: 'select',
      valueEnum: { 1: { text: t('ui.login-logs') }, 2: { text: t('ui.activity-logs') }, 3: { text: t('ui.error-logs') } },
      fieldProps: { placeholder: t('ui.select-log-type') },
    },
    { title: t('account.username'), dataIndex: 'account_name', key: 'account_name', width: 100 },
    { title: 'ip', dataIndex: 'clientIp', key: 'clientIp', width: 120, search: false },
    { title: t('ui.ip-address'), dataIndex: 'clientLocation', key: 'clientLocation', width: 120, search: false },
    { title: t('ui.request-url'), dataIndex: 'apiAddress', key: 'apiAddress', width: 150, search: false },
    {
      title: t('ui.request-data'),
      dataIndex: 'apiRequest',
      key: 'apiRequest',
      width: 150,
      search: false,
      render: (_, r) => (r.apiRequest ? <pre style={{ margin: 0, overflow: 'auto', maxHeight: 80 }}>{r.apiRequest}</pre> : '-'),
    },
    {
      title: t('ui.response-data'),
      dataIndex: 'apiResponse',
      key: 'apiResponse',
      width: 150,
      search: false,
      render: (_, r) => (r.apiResponse ? <pre style={{ margin: 0, overflow: 'auto', maxHeight: 80 }}>{r.apiResponse}</pre> : '-'),
    },
    { title: t('ui.description'), dataIndex: 'remark', width: 100, key: 'remark', search: false },
    { title: t('ui.log-subject'), dataIndex: 'subject', width: 100, key: 'subject', search: false },
    {
      title: t('ui.created-at'),
      dataIndex: 'addTime',
      key: 'addTime',
      width: 160,
      search: false,
      render: (_, r) => timeToDate(r.addTime, 'YYYY-MM-DD HH:mm:ss'),
    },
    {
      title: t('common.action'),
      width: 100,
      key: 'action',
      fixed: 'right',
      search: false,
      render: (_, record) => <AuthControl userInfo={props?.userInfo} list={list} record={{ ...record, key: record.id }} type="menu" />,
    },
  ];

  const request = async (params) => {
    const { current, pageSize, ...rest } = params || {};
    const res = await props?.audioFunc?.fetchAudioList({ pageNo: current, pageSize, ...rest });
    return { data: res?.data ?? [], total: res?.totalCount ?? 0, success: true };
  };

  const rowSelection = {
    selectedRowKeys,
    onChange: (keys) => setSelectedRowKeys(keys),
  };

  return (
    <div>
      <ProTable
        actionRef={actionRef}
        rowKey="id"
        request={request}
        columns={columns}
        scroll={{ x: 1400 }}
        pagination={{ pageSize: 20, pageSizeOptions: ['10', '20', '50', '100'], showSizeChanger: true, showTotal: (total) => t('ui.total', { total }) }}
        search={{ labelWidth: 'auto', searchText: t('common.query'), resetText: t('common.reset') }}
        rowSelection={rowSelection}
        tableAlertRender={false}
        toolBarRender={() => [
          <AuthControl
            key="batch"
            userInfo={props?.userInfo}
            list={[{
              name: t('ui.bulk-delete'),
              permission: 'audio.deletelog',
              rest: { disabled: selectedRowKeys?.length === 0 },
              type: 'primary',
              icon: <CloudSyncOutlined />,
              click: () => {
                if (selectedRowKeys?.length === 0) {
                  notification.error({ message: t('ui.select-logs-to-delete') });
                  return;
                }
                props?.audioFunc?.deleteAudio({ ids: selectedRowKeys }).then(() => {
                  setSelectedRowKeys([]);
                  notification.success({ message: t('ui.deleted-successfully'), description: t('ui.log-deleted-successfully') });
                  actionRef.current?.reload();
                });
              },
            }]}
            type="button"
          />,
        ]}
      />
    </div>
  );
};

LogsList.propTypes = {
  audioFunc: PropTypes.object,
  userInfo: PropTypes.object,
  audio: PropTypes.object,
};

export default connect(
  (state) => ({ userInfo: state?.common?.data, audio: state?.audio }),
  (dispatch) => ({ audioFunc: bindActionCreators(audioAction, dispatch) })
)(LogsList);
