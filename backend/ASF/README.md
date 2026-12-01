# asf
asf 多租户rbac 权限管理系统后端
- 运行方式 在 asf.web目录下面 `appsettings.json` 内修改本地数据库连接方式与数据库类型 数据库类型是个枚举类型,配置完成后，使用下方 SQL 文件初始化数据库，再启动程序。

## PostgreSQL 初始化

在 Navicat 或其他 PostgreSQL 客户端中连接到空数据库，按 UTF-8 执行 [db.sql](ASF.Web/db.sql)。文件包含当前 ASF 的表结构、数据、约束、索引和序列状态，已在 PostgreSQL 18.6 的空库中验证。
