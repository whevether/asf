# 本地 ASF 数据库待确认清单

已核对清理后的本地 PostgreSQL `asf`。API 共清理 50 条，随后新增修改账户名登记 1 条。已删除的记录 ID 保存在 [清理脚本](backend/ASF/ASF.Web/Sql/20261201_trim_legacy_catalog.sql)中。

| 类别 | 清理前 | 已删除 | 当前 |
| --- | ---: | ---: | ---: |
| 多语言 | 85 | 31 | 54 |
| API | 136 | 50 | 87 |
| 权限 | 60 | 39 | 21 |
| 菜单 | 15 | 0 | 15 |
| 角色与权限关联 | 74 | 39 | 35 |

## 多语言

库内仅剩 `CN` 和 `EN`，各 27 条。保留的 27 条旧 `ID` 文案已迁移到 `EN`，记录 ID 保持原值。

`common.action`、`common.add`、`common.edit`、`common.query`、`common.reset` 和 `common.remember.me` 已用于前端界面。当前没有待清理的翻译记录。

## API 登记已确认

| ID | 方法 | 后端路径 | 权限 ID |
| --- | --- | --- | --- |
| 478196932382978048 | GET | `/api/asf/country/details` | 478194271101284352 |
| 627426981067579392 | GET | `/api/asf/appsetting/getappsetting/{id?}` | 16 |
| 86 | PUT | `/api/asf/account/modifyusername` | 3 |

应用设置登记覆盖有 ID 和无 ID 两种路径。其他接口的多个请求方法按确认结果保留。当前没有待确认的 API 登记。[登记升级脚本](backend/ASF/ASF.Web/Sql/20261201_align_api_paths.sql)

## 共用权限

权限 `16`（`/control/openapi`）保留。清理后仍关联 8 条 API 和 3 条角色记录。当前使用的接口包括账户信息、头像修改和文件上传。

## 菜单

15 条菜单全部保留，均对应当前页面或有效菜单分组。
