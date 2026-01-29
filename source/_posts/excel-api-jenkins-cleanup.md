---
title: 接口自动化接进 Jenkins 后，清理数据失败了
date: 2026-01-29 21:20:00
categories:
  - 接口测试
tags:
  - Jenkins
  - pytest
  - 测试数据清理
---

一月底把 [kdt-excel-pytest](https://gitee.com/lyh53/kdt-excel-pytest) 接进 Jenkins 后，本地跑得好好的清理逻辑出了问题：跑完用例，造的数据还在，第二次执行就撞唯一键。

清理原来是写在 session 作用域的 yield 夹具里的，yield 后面删数据。本地 pytest 跑没问题，到 Jenkins 里换成 `run.py` 传环境参数执行，夹具的收尾没有按预期跑到。具体原因查了一阵，后来干脆不依赖夹具了，把清理挪到 `pytest_sessionfinish`：

```python
def pytest_sessionfinish(session):
    if not hasattr(session.config, "teardown_executed"):
        with Database() as db:
            db.execute_sql(SQL1, SQL2)
        session.config.teardown_executed = True
```

`pytest_sessionfinish` 不管用例成功还是失败都会走，标一个 `teardown_executed` 防止重复执行。清理 SQL 按前缀删：

```sql
delete from base_data_store_center where code like 'test_ck_%';
delete from op_logs where extra like '{"code":"test_ck_%';
```

前缀 `test_ck_` 是造数据时定好的，条件不敢写宽。

改到这一步，又碰到数据库连接的问题：`with Database() as db` 报上下文管理器缺失，说明原来这个类只实现了普通连接，没写 `__enter__` / `__exit__`。补上之后，连接关闭也交给 with 管，清理逻辑才真正跑完。

## 同一阶段顺手修的地方

- 慢接口统计往 CSV 写的时候，目录不存在会报错，运行时先确保 `slow_api/` 在。
- 命令行环境参数加了校验，传错值直接提示。
- 报告路径按环境分开，通知从 `html_report/summary.json` 取统计，不再依赖旧数据源。
- 夹具收尾、钩子、环境参数这些原本靠“本地能跑”的地方，在 Jenkins 下都重新核对了一遍。

CI 上跑自动化，最容易被忽略的就是运行结束后的收尾。用例失败还能看到红，数据没清干净往往是下一次才炸出来。
