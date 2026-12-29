---
title: IHRM 接口练习用 unittest 加 requests
date: 2022-11-10 21:33:00
cover: /img/covers/ihrm-api-unittest-framework.jpg
categories:
  - 接口测试
tags:
  - unittest
  - requests
  - IHRM
  - 接口自动化
---

这是 2022 年一套 IHRM 接口自动化练习，[仓库](https://gitee.com/junan-testing/ihrm-api-test-framework) 里是 Python + unittest + requests，三层目录：`api/` 接口封装，`common/` 鉴权和工具，`scripts/` 用例。

业务接口都要带 token。每个用例类开始前调一次 `get_header()`：登录，取 `data` 里的 token 拼成 Bearer 头，后面的增删改查都用它。后来看代码发现两处登录地址写得不一样，一处 `ihrm-java.itheima.net`，一处 `ihrm-test.itheima.net`，当时只想着跑通没管。地址应该放配置里，不然换环境满仓库找字符串。

数据自己造、自己删。员工用例固定一个手机号，`setUp` 和 `tearDown` 各删一次；查询用例反过来，`setUp` 用 SQL 插一条固定 id，测完删。重复跑不会因残留数据失败，串行没问题，同一个库并发跑会互相影响。

断言收进一个函数，四条检查：状态码、`success`、`code`、`message` 是否包含预期文案，`message` 用 `assertIn` 不做全等。测试数据放 `data/*.json`，用 `parameterized` 展开；登录和新增员工各有一份参数化版本，但 `run_suite.py` 只挂了登录那个类，员工那行还注释着，没接完。

`run_suite.py` 用 `htmltestreport` 生成 HTML 到 `report/ihrm.html`，日志到 `log/ihrm.log`，入口是 `unittest.makeSuite`，README 标了 Python 3.10。

这套东西能做的有限：登录、员工增删改查按顺序跑完，失败有一份 HTML。问题也明显：地址和 token 逻辑散着，数据清理每个用例自己写，用例多了重复代码比断言还长。后面再写接口框架，环境配置和公共前置得先收拢。
