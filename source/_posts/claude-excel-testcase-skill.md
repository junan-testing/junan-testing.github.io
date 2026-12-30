---
title: 让 Claude Code 照着 Excel 框架写接口用例
date: 2026-09-03 20:29:00
cover: /img/covers/claude-excel-testcase-skill.jpg
categories:
  - AI 测试
tags:
  - Claude Code
  - Skills
  - 接口测试
---

[我的接口框架](https://gitee.com/junan-testing/kdt-excel-pytest) 用例是一行行写在 Excel 里的，字段有十八个。让 AI 生成用例，最大的问题不是它不会设计场景，而是它不知道表里每一列该怎么填。直接说“帮我生成接口用例”，出来的东西贴不进表。

## 先让它读框架

与其把规则全写在提示词里，不如让它自己把框架读一遍。我给的提示是这样的：

```text
请阅读当前项目的接口自动化框架代码，重点看这几个文件：
- testcases/test_runner.py（测试运行入口）
- utils/excel_utils.py（怎么读用例）
- utils/analyse_case.py（怎么解析用例）
- utils/asserts.py（怎么做断言）
- utils/extractor.py（怎么做接口关联提取）
- data/测试用例完整版.xlsx（用例包含哪些字段）

告诉我 Excel 里字段分别是什么、怎么填，断言和接口关联是怎么做的，
再基于这个背景生成一份 CLAUDE.md。
```

项目 `CLAUDE.md` 定下来以后，再把生成用例的流程做成一个 Skill，放在 `.claude/skills/erp-testcase-generator/skill.md`：

```markdown
---
name: erp-testcase-generator
description: 按 Excel 框架格式生成接口用例
triggers:
  - 生成ERP接口用例
  - 生成Excel用例
---

# 角色
你是一名接口测试工程师，产出的是可以直接写进 Excel 的用例行，不是 Python 脚本。

# 字段
id, feature, story, title, method, path, headers, params, data, json, files,
check, expected, sql_check, sql_expected, jsonExData, sqlExData, is_true
```

Skill 里把几个硬性规则固定下来：

- `path` 只写接口路径，不带域名。
- `headers`、`params`、`data`、`json`、`files` 在表里是**字符串形式的字典**，框架会读出来再转。
- `check` 和 `expected` 是一一对应的字符串列表，用来做响应字段断言。
- 登录用例的验证码填框架里 OCR 工具的返回值；需要鉴权的接口在 headers 里写 `"x-auth-token":"{{token}}"`。
- 前置用例产生的数据用 `jsonExData` 提取；后面的用例用 `{{变量名}}` 引用，并按依赖顺序排列。
- `is_true` 固定写 TRUE。

流程按“分析接口文档 → 正向用例 → 必填缺失、类型错误、越界等逆向用例 → 不存在的资源、未鉴权、重复操作等异常用例 → 处理关联变量 → 输出全部十八列的 Markdown 表格”来走。用例 ID 按模块缩写加序号，最后给出正向、逆向、异常各多少条、涉及几个接口、几个关联变量。

这样做的好处是，新开会话后不用再把十八列和变量规则重讲一遍，说“生成ERP接口用例”就会加载这套流程。生成出来的行我还是会过一遍，重点看断言字段和接口关联，再贴进 Excel 里跑一遍 pytest 才算数。格式对了不等于用例对。
