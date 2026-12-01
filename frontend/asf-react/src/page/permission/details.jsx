import { useTranslation } from 'react-i18next';
import React, { Fragment, useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import * as permissionAction from 'store/actions/permission';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import { timeToDate } from 'utils/storage';
import { useSearchParams } from 'react-router';
import { head } from 'utils/head';
import { Badge, Modal, notification, Switch, Tag } from 'antd';
import { BetaSchemaForm, DrawerForm, ProDescriptions } from '@ant-design/pro-components';
import { ProTableCompat, AuthControl } from 'components/index';
import * as apiAuthAction from 'store/actions/authApi';
import { ExclamationCircleOutlined } from '@ant-design/icons';
const Details = (props) => {
  const { t } = useTranslation();
  let [searchParams] = useSearchParams();
  const [details, setDetails] = useState(null);
  const [showDarw, setShowDarw] = useState(false);
  const [initFromValue, setInitFromValue] = useState(null);
  const [permissionTree, setPermissionTree] = useState([]);
  useEffect(() => {
    props?.permissionFunc?.detailsPermission({ id: searchParams.get('id') })
      .then(res => {
        setDetails(res);
      });
  }, []);
  const mapType = {
    1: t('ui.menu-group'),
    2: t('ui.menu-item'),
    3: t('ui.function')
  };
  const isSuperAdmin = props?.userInfo?.roleName?.indexOf('superadmin') > -1 && props?.userInfo?.tenancyId === '1';
  const yesNoOptions = [{ label: t('ui.no'), value: 0 }, { label: t('ui.yes'), value: 1 }];
  const httpMethodOptions = [
    { label: 'get', value: 'get' },
    { label: 'post', value: 'post' },
    { label: 'put', value: 'put' },
    { label: 'delete', value: 'delete' },
  ];

  const onOpenDarw = () => {
    props?.permissionFunc?.fetchPermissionList({ pageSize: 9999 })
      .then(res => {
        setPermissionTree(Array.isArray(res) ? res : (res?.data || []));
        setShowDarw(true);
      });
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
      title: t('ui.api-permission'),
      dataIndex: 'permissionId',
      valueType: 'cascader',
      fieldProps: { placeholder: t('ui.select-api-permission'), allowClear: true, changeOnSelect: true, options: permissionTree },
      formItemProps: { rules: [{ required: true, message: t('ui.api-permission-is-required') }] },
    },
    {
      title: t('ui.api-name'),
      dataIndex: 'name',
      valueType: 'text',
      fieldProps: { placeholder: t('ui.enter-api-name'), allowClear: true },
      formItemProps: { rules: [{ required: true, message: t('ui.api-name-is-required') }, { type: 'string', min: 2, max: 50, message: t('ui.api-name-length-2-to-50') }] },
    },
    {
      title: t('ui.api-path'),
      dataIndex: 'path',
      valueType: 'text',
      fieldProps: { placeholder: t('ui.enter-api-path'), allowClear: true },
      formItemProps: { rules: [{ required: true, message: t('ui.api-path-is-required') }, { type: 'string', min: 2, max: 50, message: t('ui.api-path-length-1-to-50') }] },
    },
    {
      title: t('ui.api-status'),
      dataIndex: 'status',
      valueType: 'select',
      fieldProps: {
        placeholder: t('ui.select-api-status'),
        allowClear: true,
        options: [{ label: t('ui.disabled'), value: 0 }, { label: t('ui.enabled'), value: 1 }],
      },
    },
    {
      title: t('ui.log-requests'),
      dataIndex: 'isLogger',
      valueType: 'select',
      fieldProps: { placeholder: t('ui.select-log-requests'), allowClear: true, options: yesNoOptions },
    },
    {
      title: t('ui.system-permission'),
      dataIndex: 'isSystem',
      valueType: 'select',
      fieldProps: { placeholder: t('ui.select-system-permission'), allowClear: true, options: yesNoOptions },
    },
    {
      title: t('ui.api-type'),
      dataIndex: 'type',
      valueType: 'select',
      fieldProps: {
        placeholder: t('ui.select-api-type'),
        allowClear: true,
        options: [{ label: t('ui.open-api'), value: 1 }, { label: t('ui.authorized-api'), value: 2 }],
      },
      formItemProps: { rules: [{ required: true, message: t('ui.api-type-is-required') }] },
    },
    {
      title: t('ui.http-methods'),
      dataIndex: 'httpMethods',
      valueType: 'select',
      fieldProps: { mode: 'multiple', placeholder: t('ui.select-http-methods'), allowClear: true, options: httpMethodOptions },
      formItemProps: { rules: [{ required: true, message: t('ui.http-methods-is-required') }] },
    },
    {
      title: t('ui.api-description'),
      dataIndex: 'description',
      valueType: 'textarea',
      fieldProps: { placeholder: t('ui.enter-api-description') },
      formItemProps: { rules: [{ type: 'string', min: 1, max: 500, message: t('ui.api-description-length-1-to-500') }] },
    },
  ];
  // 修改
  const list = [{
    name: t('common.edit'),
    permission: 'api.modify',
    isAction: true,
    click: (data) => {
      setInitFromValue({
        'id': data?.id,
        'tenancyId': data?.tenancyId,
        'name': data?.name,
        'path': data?.path,
        'permissionId': searchParams.get('parentId') === '0' ? [searchParams.get('id')] : [searchParams.get('parentId'), searchParams.get('id')],
        'httpMethods': data?.httpMethods.split(','),
        'status': data?.status,
        'type': data?.type,
        'isSystem': data?.isSystem,
        'description': data?.description,
        'isLogger': data?.isLogger
      });
      onOpenDarw();
    }
  }, {
    name: t('ui.delete-api'),
    permission: 'api.delete.[0-9]{1,100}',
    click: (data) => {
      Modal.confirm({
        title: t('ui.delete-this-api'),
        icon: <ExclamationCircleOutlined />,
        content: t('ui.deleting-this-api-is-permanent'),
        okText: t('ui.confirm'),
        cancelText: t('ui.cancel'),
        onOk: () => {
          props?.apiAuthFunc.deleteApi(data?.id)
            .then(() => {
              notification['success']({
                message: t('ui.deleted-successfully'),
                description: t('ui.api-deleted-successfully')
              });
              setTimeout(() => {
                props?.permissionFunc?.detailsPermission({ id: searchParams.get('id') })
                  .then(res => {
                    setDetails(res);
                  });
              }, 500);
            });
        }
      });
    }
  }];
  const columns = [{
    title: 'ID',
    dataIndex: 'id',
    key: 'id',
    fixed: 'left',
    width: 100
  }, {
    title: t('ui.tenant'),
    dataIndex: 'tenancyId',
    width: 100,
    key: 'tenancyId',
    render: (text) => {
      let data = props?.tenancyList.find(f => f.id == text);
      return <span>{data?.name}</span>;
    }
  }, {
    title: t('ui.api-name'),
    dataIndex: 'name',
    width: 100,
    key: 'name'
  }, {
    title: t('ui.http-method'),
    dataIndex: 'httpMethods',
    width: 70,
    key: 'httpMethods'
  }, {
    title: t('ui.api-status'),
    dataIndex: 'status',
    width: 80,
    key: 'status',
    render: (text, record) => {
      const mapStatus = {
        0: t('ui.disabled'),
        1: t('ui.enabled')
      };
      return props?.userInfo.actions.includes('api.modifystatus') ? <Switch checked={Boolean(text)} checkedChildren={t('ui.enabled')}
        unCheckedChildren={t('ui.disabled')} onChange={(e) => {
          props?.apiAuthFunc?.modifyStatus({ id: record?.id, status: Number(e) }).then(() => {
            notification['success']({
              message: t('ui.updated-successfully'),
              description: t('ui.api-status-updated-successfully')
            });
            props?.permissionFunc?.detailsPermission({ id: searchParams.get('id') })
              .then(res => {
                setDetails(res);
              });
          });
        }} /> : mapStatus[text];
    }
  }, {
    title: t('ui.api-type'),
    dataIndex: 'type',
    width: 80,
    key: 'type',
    render: (text) => {
      const mapStatus = {
        1: t('ui.public-api'),
        2: t('ui.authorized-api')
      };
      return mapStatus[text];
    }
  }, {
    title: t('ui.system-api'),
    dataIndex: 'isSystem',
    width: 60,
    key: 'isSystem',
    render: (text) => {
      const mapStatus = {
        0: t('ui.no'),
        1: t('ui.yes')
      };
      return mapStatus[text];
    }
  }, {
    title: t('ui.log-requests'),
    dataIndex: 'isLogger',
    width: 60,
    key: 'isLogger',
    render: (text) => {
      const mapStatus = {
        0: t('ui.no'),
        1: t('ui.yes')
      };
      return mapStatus[text];
    }
  }, {
    title: t('ui.api-path'),
    dataIndex: 'path',
    width: 100,
    key: 'path'
  }, {
    title: t('ui.permission-id.field'),
    dataIndex: 'permissionId',
    width: 100,
    key: 'permissionId'
  }, {
    title: t('ui.description'),
    dataIndex: 'description',
    width: 150,
    key: 'description'
  }, {
    title: t('ui.created-at'),
    dataIndex: 'createTime',
    key: 'createTime',
    width: 100,
    render: (text) => {
      return timeToDate(text, 'YYYY-MM-DD  HH:mm:ss');
    }
  }, {
    title: t('common.action'),
    key: 'action',
    width: 150,
    fixed: 'right',

    render: (record) => {
      return ( <AuthControl userInfo={props?.userInfo} list={list} record={record} type="menu" />);
    }
  }];
  //提交表单
  const onFinish = async (data) => {
    data.permissionId = data?.permissionId.slice(-1)[0];
    data.httpMethods = data?.httpMethods.join(',');
    data.id = initFromValue.id;
    await props?.apiAuthFunc?.modifyApi(data);
    notification.success({
      message: t('ui.updated-successfully'),
      description: t('ui.api-updated-successfully')
    });
    setTimeout(() => {
      props?.permissionFunc?.detailsPermission({ id: searchParams.get('id') })
        .then(res => {
          setDetails(res);
        });
    }, 500);
  };
  return (
    <div className="permission-details">
      {head(t('ui.permission-details'))}
      {
        details && <Fragment>
          <ProDescriptions
            title={t('ui.permission-details')}
            bordered
            style={{ marginBottom: '10px' }}
            column={{ xxl: 4, xl: 3, lg: 3, md: 3, sm: 2, xs: 1 }}
            columns={[
              { title: t('ui.permission-name'), render: () => (details?.name) },
              { title: t('ui.permission-type'), render: () => (mapType[details?.type]) },
              { title: t('ui.sort-order'), render: () => (details?.sort) },
              { title: t('ui.system-permission'), render: () => (details?.isSystem === 1 ? <Tag color="success">{t('ui.yes')}</Tag> : <Tag color="red">{t('ui.no')}</Tag>) },
              { title: t('ui.permission-code'), render: () => (details?.code) },
              { title: t('ui.enabled.field'), render: () => (details?.enable === 1 ? <Badge status="processing" text={t('ui.enabled')} /> : t('ui.disabled')) },
            ]}
          />
          {
            details?.permissionMenus && <ProDescriptions
              title={t('ui.permission-menu')}
              bordered
              style={{ marginBottom: '10px' }}
              column={{ xxl: 4, xl: 3, lg: 3, md: 3, sm: 2, xs: 1 }}
              columns={[
                { title: t('ui.menu-title'), render: () => (details?.permissionMenus?.title) },
                { title: t('ui.menu-subtitle'), render: () => (details?.permissionMenus?.subtitle) },
                { title: t('ui.menu-url'), render: () => (details?.permissionMenus?.menuUrl) },
                { title: t('ui.system-menu'), render: () => (details?.permissionMenus?.isSystem === 1 ? t('ui.system-menu.field') : t('ui.non-system-permission')) },
                { title: t('ui.hide-menu'), render: () => (details?.permissionMenus?.menuHidden === 1 ? <Tag title={t('ui.hidden')} color="red" /> : t('ui.visible')) },
                { title: t('ui.menu-icon'), render: () => (details?.permissionMenus?.icon) },
                { title: t('ui.menu-description'), render: () => (details?.permissionMenus?.description) },
              ]}
            />
          }

          <h3 style={{ fontWeight: 600 }}>{t('ui.permission-api')}</h3>
          <ProTableCompat dataSource={details?.apis} columns={columns} />
          <DrawerForm
            title={t('ui.edit-api')}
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
        </Fragment>
      }

    </div>
  );
};
Details.propTypes = {
  permissionFunc: PropTypes.object,
  apiAuthFunc: PropTypes.object,
  userInfo: PropTypes.object,
  permission: PropTypes.object,
  authApi: PropTypes.object,
  tenancyList: PropTypes.arrayOf(Object)
};
export default connect(state => ({
  userInfo: state?.common?.data,
  permission: state?.permission,
  tenancyList: state?.common?.tenancyList
}), dispatch => {
  return {
    apiAuthFunc: bindActionCreators(apiAuthAction, dispatch),
    permissionFunc: bindActionCreators(permissionAction, dispatch)
  };
})(Details);