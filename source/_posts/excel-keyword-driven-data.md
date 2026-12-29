---
title: Excel 写接口用例麻烦在数据
date: 2026-01-19 20:26:00
cover: /img/covers/excel-keyword-driven-data.jpg
categories:
  - 接口测试
tags:
  - kdt-excel-pytest
  - pytest
  - 关键字驱动
---

[kdt-excel-pytest](https://gitee.com/junan-testing/kdt-excel-pytest) 是 Excel 关键字驱动的接口自动化，一条用例一行，pytest 读表参数化执行。选表格是因为组里几个人一起写用例，有人不写 Python，表格看得懂，加一行改改字段就能跑。回头看框架代码没多少，时间大多花在数据上。

表头两行：第一行中文给人看，第二行字段名给代码读，第三行起是数据。一行读成字典，字段有 id、feature、story、title、method、path、headers、params、data、json、files、check、expected、sql_check、sql_expected、三种提取字段和 is_true。

变量传递靠一个全局 `all` 字典：登录提取 token 写成 `{"token": "access_token"}`，JSON、SQL、正则三种来源都支持，后面用例写 `{{token}}` 引用，模板渲染完转回字典。

能跑，但两处想改。一是 `eval`：headers、params、data 从 Excel 读出来是字符串，图省事直接 `eval` 转字典，能执行任意 Python，表格里贴进什么框架都照跑。重写换 `json.loads` 和 `ast.literal_eval`，解析不了报「第 N 行某字段格式错误」，比 SyntaxError 好查。二是先后依赖：场景靠执行顺序和 `all` 撑着，单独跑一条缺变量，重跑要带整条场景，这得提前跟写用例的人讲清。

Excel 还会自己改数据：手机号、订单号变科学计数法，`001` 变 `1`，粘 JSON 引号变中文引号，请求 400 查半天问题不在接口。现在数据列统一设文本、模板变量加引号，但靠人自觉，以后想在入口加校验，碰到 `1.38E+10` 直接提示。

断言两种：单字段 JsonPath 取值比较；多字段在 `check` 写字典走 `pytest.assume`，每个字段都执行完再汇总。数据库断言 `sql_check` 和 `sql_expected` 都填了才执行。

Excel 当入口，读用例、发请求、断言、提取要稳，坏数据尽早给出能定位的报错。用例规模上来，字段校验、模板语法、版本 diff 得补，不然维护成本反超手写 pytest。
