import { ProCard } from '@ant-design/pro-components';
import { useTranslation } from 'react-i18next';
import { Row, Col, Avatar, Tag, notification, Modal, Upload } from 'antd';
import React, { Fragment, useEffect, useState } from 'react';
import { head } from 'utils/head';
import * as accountAction from 'store/actions/account';
import * as commonAction from 'store/actions/common';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import { useSearchParams } from 'react-router';
import { AppstoreAddOutlined, AimOutlined, FieldTimeOutlined, PhoneOutlined, AlignCenterOutlined, UsergroupDeleteOutlined, UserOutlined, UserSwitchOutlined, BankOutlined, InboxOutlined } from '@ant-design/icons';
import PropTypes from 'prop-types';
import { timeToDate } from 'utils/storage';
import { ProTableCompat } from 'components/index';
const Details = (props) => {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [details, setDetails] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [searchParams] = useSearchParams();
  const accountId = props.ownAccount ? null : searchParams.get('id');

  const loadDetails = async () => {
    setLoading(true);
    try {
      const result = props.ownAccount
        ? await props.accountFunc.getAccountProfile()
        : await props.accountFunc.getAccountDetails({ id: accountId });
      setDetails(result);
    } catch {
      // 请求拦截器会提示错误。
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    setDetails(null);
    loadDetails();
  }, [accountId, props.ownAccount]);
  const mapSex = {
    0: t('ui.unknown'),
    1: t('ui.male'),
    2: t('ui.female')
  };
  const mapStatus = {
    0: t('ui.disabled'),
    1: t('ui.enabled')
  };
  const postColumns = [{
    title: 'ID',
    dataIndex: 'id',
    key: 'id',
    width: '100px'
  }, {
    title: t('ui.tenant'),
    dataIndex: 'tenancyId',
    width: 150,
    key: 'tenancyId',
    render: (text) => {
      let data = props.tenancyList?.find(f => f.id == text);
      return <span>{data?.name}</span>;
    }
  }, {
    title: t('ui.position-name'),
    dataIndex: 'name',
    key: 'name',
    width: '100px'
  }, {
    title: t('ui.sort-order'),
    dataIndex: 'sort',
    key: 'sore',
    width: '100px'
  }, {
    title: t('ui.position-description'),
    dataIndex: 'description',
    key: 'description',
    width: '100px'
  }, {
    title: t('ui.status'),
    dataIndex: 'enable',
    key: 'enable',
    render: (text) => {
      return mapStatus[text];
    }
  }, {
    title: t('ui.created-at'),
    dataIndex: 'createTime',
    key: 'createTime',
    render: (text) => {
      return timeToDate(text, 'YYYY-MM-DD  HH:mm:ss');
    }
  }];
  const roleColumns = [{
    title: 'ID',
    dataIndex: 'id',
    key: 'id',
    fixed: 'left',
    width: '100px'
  }, {
    title: t('ui.tenant'),
    dataIndex: 'tenancyId',
    width: 150,
    key: 'tenancyId',
    render: (text) => {
      let data = props.tenancyList?.find(f => f.id == text);
      return <span>{data?.name}</span>;
    }
  }, {
    title: t('ui.role-name'),
    dataIndex: 'name',
    width: 150,
    key: 'name'
  }, {
    title: t('ui.role-status'),
    dataIndex: 'enable',
    width: 150,
    key: 'enable',
    render: (text) => {
      return mapStatus[text];
    }
  }, {
    title: t('ui.description'),
    dataIndex: 'description',
    width: 150,
    key: 'description'
  }, {
    title: t('ui.created-at'),
    dataIndex: 'createTime',
    key: 'createTime',
    width: 200,
    render: (text) => {
      return timeToDate(text, 'YYYY-MM-DD  HH:mm:ss');
    }
  }];
  return (
    <div className="account-details">
      {head(t(props.ownAccount ? 'common.user.center' : 'ui.account-details'))}
      <Row gutter={24}>
        <Col lg={8} md={24} sm={24}>
          <ProCard variant="borderless" style={{ marginBottom: 24 }} loading={loading}>
            <Fragment>
              <div className="avatarHolder">
                <Avatar alt="" src={details?.avatar ? decodeURIComponent(details.avatar) : undefined} className="avatar" onClick={() => setShowModal(true)} style={{cursor: 'pointer'}}/>
                <div className="name m-10">{t('ui.name.label')} <Tag color="#108ee9">{details?.name}</Tag></div>
                <div className="m-10">{t('ui.username.label')} <Tag color="#108ee9">{details?.username}</Tag></div>
                <div className="m-10">{t('ui.user-id.label')} <Tag color="#108ee9">{details?.id}</Tag></div>
              </div>
              <div className="detail">
                <p>
                  <AppstoreAddOutlined
                    style={{ marginRight: 8 }} />
                  {t('ui.last-login-ip.label')} <Tag color="#108ee9">{details?.loginIp}</Tag>
                </p>
                <p>
                  <AimOutlined
                    style={{ marginRight: 8 }} />
                  {t('ui.last-login-location.label')} <Tag color="#108ee9">{details?.loginLocation}</Tag>
                </p>
                <p>
                  <FieldTimeOutlined
                    style={{ marginRight: 8 }} />
                  {t('ui.last-login-time.label')} <Tag color="#108ee9">{timeToDate(details?.loginTime, 'YYYY-MM-DD  HH:mm:ss')}</Tag>
                </p>
                <p>
                  <PhoneOutlined
                    style={{ marginRight: 8 }} />
                  {t('ui.phone-number.label')} <Tag color="#108ee9">{details?.telPhone}</Tag>
                </p>
                <p>
                  <AlignCenterOutlined
                    style={{ marginRight: 8 }} />
                  {t('ui.email-address.label')} <Tag color="#108ee9">{details?.email}</Tag>
                </p>
                <p>
                  <UsergroupDeleteOutlined
                    style={{ marginRight: 8 }} />
                  {t('ui.gender.label')} <Tag color="#108ee9">{mapSex[details?.sex]}</Tag>
                </p>
                <p>
                  <UserOutlined
                    style={{ marginRight: 8 }} />
                  {t('ui.account-status.label')} <Tag color="#108ee9">{mapStatus[details?.status]}</Tag>
                </p>
                <p>
                  <UserSwitchOutlined
                    style={{ marginRight: 8 }} />
                  {t('ui.department.label')} <Tag color="#108ee9">{details?.department?.name}</Tag>
                </p>
                <p>
                  <BankOutlined style={{ marginRight: 8 }} />
                  {t('ui.tenant.label')} <Tag color="#108ee9">{details?.tenancys?.name}</Tag>
                </p>
              </div>
            </Fragment>
          </ProCard>
        </Col>
        <Col lg={16} md={24} sm={24}>
          <ProCard
            className="tabsCard"
            variant="borderless"
            loading={loading}
          >
            {
              details && <Fragment>
                <div className="userinfo-wrapper">
                  <h3 style={{ fontWeight: 600 }}>{t('ui.user-roles')}</h3>
                  <ProTableCompat dataSource={details?.roles} columns={roleColumns} />
                </div>
                <div className="userinfo-wrapper">
                  <h3 style={{ fontWeight: 600 }}>{t('ui.user-positions')}</h3>
                  <ProTableCompat dataSource={details?.posts} columns={postColumns} />
                </div>
              </Fragment>
            }
          </ProCard>
        </Col>
      </Row>
      <Modal title={t('ui.edit-avatar')} open={showModal} closable={true} onCancel={()=>setShowModal(false)} onOk={()=>setShowModal(false)}>
        <Upload.Dragger name="files" customRequest={(obj) => {
          let formData = new FormData();
          formData.append('file', obj.file);
          formData.append('type', 'avatar');
          props?.commonFunc?.upload(formData)
            .then(res => {
              if (res?.length <= 0) {
                notification.error({ message: t('ui.select-an-avatar-to-upload') });
                return;
              }
              props?.accountFunc.modifyAccountAvatar({ id: details?.id, avatar: res[0]?.url })
                .then(() => {
                  loadDetails();
                  setShowModal(false);
                });
            });
        }} beforeUpload={(file) => {
          const isImg = file.type === 'image/png' || file.type === 'image/jpg' || file.type === 'image/jpeg' || file.type === 'image/gif' || file.type === 'image/svg+xml';
          if (!isImg) {
            notification.error({ message: t('ui.only-image-files-are-allowed') });
          }
          return isImg;
        }} accept="image/*">
          <p className="ant-upload-drag-icon">
            <InboxOutlined />
          </p>
          <p className="ant-upload-text">{t('ui.click-or-drag-a-file-here-to-upload')}</p>
        </Upload.Dragger>
      </Modal>
    </div>
  );
};

Details.propTypes = {
  ownAccount: PropTypes.bool,
  accountFunc: PropTypes.object,
  commonFunc: PropTypes.object,
  account: PropTypes.object,
  tenancyList: PropTypes.arrayOf(Object)
};
export default connect(state => ({
  account: state?.account,
  tenancyList: state?.common?.tenancyList
}), dispatch => {
  return {
    accountFunc: bindActionCreators(accountAction, dispatch),
    commonFunc: bindActionCreators(commonAction, dispatch)
  };
})(Details);