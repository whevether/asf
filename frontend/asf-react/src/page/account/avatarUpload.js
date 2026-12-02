import { Upload } from 'antd';
import { upload } from 'store/actions/common';
import { modifyAccountAvatar } from 'store/actions/account';

export function avatarUploadProps({ dispatch, accountId, notification, t, onSaved }) {
  return {
    accept: '.jpg,.jpeg,.png,.gif,.webp',
    beforeUpload(file) {
      if (/\.(jpe?g|png|gif|webp)$/i.test(file.name)) return true;

      notification.error({ title: t('ui.only-image-files-are-allowed') });
      return Upload.LIST_IGNORE;
    },
    async customRequest({ file, onSuccess, onError }) {
      try {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('type', 'avatar');
        const [avatar] = await dispatch(upload(formData)) ?? [];
        if (typeof avatar !== 'string' || !avatar) {
          const title = t('ui.select-an-avatar-to-upload');
          notification.error({ title });
          onError?.(new Error(title));
          return;
        }

        await dispatch(modifyAccountAvatar({ id: accountId, avatar }));
        onSuccess?.(avatar);
      } catch (error) {
        onError?.(error);
        return;
      }

      onSaved();
    },
  };
}
