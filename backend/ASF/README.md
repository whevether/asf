# asf
asf 多租户rbac 权限管理系统后端
- 运行方式 在 asf.web目录下面 `appsettings.json` 内修改本地数据库连接方式与数据库类型 数据库类型是个枚举类型,修改完成之后运行 ./bash 迁移数据表到数据库中。 然后导入对应的初始化数据sql脚本; 运行程序;
`docker exec -ti 31b90f76c641 pg_dump  -U kong -d asf -O -x -c --inserts --if-exists --quote-all-identifiers >./db.sql`

## PostgreSQL 数据库升级

已有 ASF 数据库在部署新版后端前执行 `ASF.Web/Sql/20261201_align_shared_schema.sql`。执行前将会话的 `TimeZone` 设置为旧数据写入时使用的时区。脚本会在一个事务中转换时间列、修正应用设置列名并扩展文本长度，已有国家币种和汇率数据会保留。全新数据库使用更新后的 `ASF.Web/db.sql` 初始化。

从历史 `db.sql` 初始化后，执行 `ASF.Web/Sql/20261201_trim_legacy_catalog.sql`，清理未接入模块的配置并将保留的旧英文翻译迁移到 `EN`。
