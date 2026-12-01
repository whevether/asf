# ASF React 管理端

基于 React 19、Ant Design 6、Redux Toolkit 和 React Router 的多租户管理端，提供角色及按钮权限控制、会员查询、资料审核和财务记录页面。

## 安装与运行

使用 Node.js `^22.22.0 || >=24.11.0` 和 npm 10 以上版本，执行 `npm install` 安装依赖。

- `npm run dev`：启动 Vite 开发服务器。
- `npm start`：启动 Webpack 开发服务器、静态检查和测试监听。
- `npm run build`：构建 Webpack 生产包并退出。
- `npm run buildvite`：构建 Vite 生产包。
- `npm run build:prod`：构建 Webpack 生产包并启动本地预览。
- `npm test -- --runInBand --watchman=false`：运行 Jest 测试。

API 地址和 AES 配置来自当前模式的 `.env` 文件。Vite 与 Webpack 均保留独立构建入口，Redux Toolkit Store 和请求拦截由两个入口共用。

业务响应采用 `status: 200` 和 `data`，其它状态均作为失败处理。中英文界面设置同步写入 `Accept-Language` 请求头。

会员、相册、动态及社交列表只展示已接入的操作；不提供调用不存在方法的占位编辑或审核菜单。会员 VIP 和余额信息由后端账目计算。

Docker 构建使用匹配项目 engines 的 Node 24，并通过标准构建命令生成静态文件。Vite 同时保留原始资源和 gzip/Brotli 文件，普通静态服务器无需额外配置即可加载页面。

## 依赖升级（2026-12-01）

React Router 升至 8.5.3。路由配置、链接和 Hooks 从 `react-router` 导入，浏览器入口的 `RouterProvider` 从 `react-router/dom` 导入。Vite 和 Webpack 的自动导入配置同步更新。 [React Router 官方迁移文档](https://reactrouter.com/upgrading/v7)

Ant Design 升至 6.7.2，Pro Components 采用声明兼容 Ant Design 6 的 `3.1.16-0` beta 版本。i18next 27.2.10 与 react-i18next 18.0.3 保持配套，现有 `initReactI18next`、`I18nextProvider` 与 `useTranslation` 调用兼容。工具链同步升级 Babel、Vite、Webpack、ESLint 和 CSS 相关 loader。 [Ant Design 更新日志](https://github.com/ant-design/ant-design/releases/tag/6.7.2) · [react-i18next 更新日志](https://github.com/i18next/react-i18next/blob/master/CHANGELOG.md)

Jest 测试、Vite 与 Webpack 生产构建均通过。Jest 的传递 Babel 7 语法插件仍会触发 npm 的 peer 版本告警。
