let notificationApi;

export function bindNotificationApi(api) {
  notificationApi = api;
  return () => {
    if (notificationApi === api) notificationApi = undefined;
  };
}

export function notify(type, config) {
  notificationApi?.[type](config);
}
