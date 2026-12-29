---
title: 用例跳过和重试都放 Excel 里
date: 2026-01-25 23:05:00
cover: /img/covers/kdt-case-control.jpg
categories:
  - 接口测试
tags:
  - pytest
  - kdt-excel-pytest
  - 用例控制
---

[kdt-excel-pytest](https://gitee.com/junan-testing/kdt-excel-pytest) 表格里有 `is_true` 和 `reruns` 两列，用例跑不跑、失败重试几次，写用例的人自己填。处理不在读表阶段，在 pytest 收集钩子里：`is_true` 为假加 skip 标记，`reruns` 大于 0 加 `flaky` 标记，重试靠 `pytest-rerunfailures`。

不在 `read_excel` 里过滤，是因为过滤掉就看不见这些用例了，报告里跳过数和失败数对不上。读表全读，留给钩子标记。

顺序和分组有 `story` 和 `order` 两个字段。1 月 23 日写了个分组排序装饰器：先按 `story` 分进字典，组内按 `order` 排，再按组顺序铺平，同一场景用例连在一起，全局 `all` 里存的 token、id 不会被别的场景覆盖。现在这个装饰器在 `read_excel` 上是注释掉的，排序还没启用，读出来是表里原顺序，先把思路记下来，要用再打开。

为什么不直接用 pytest 的 marker 筛选？命令行筛选是给熟悉 pytest 的人用的，表格这两列是给只会填表的人用的。钩子读参数加 marker，对写用例的人透明。代价是 `conftest.py` 得知道 `case` 这个参数存在，用例入口换参数名，这段就得跟着改。
