---
title: Web UI 自动化第一版，关键字写在 Excel 里
date: 2025-12-08 22:10:00
categories:
  - UI 自动化
tags:
  - Selenium
  - pytest
  - 关键字驱动
---

12 月初开始写 Web UI 的关键字驱动框架，[仓库](https://gitee.com/lyh53/kdt-ui-auto-framework)。和接口那套一样，用例还是放 Excel，只是从一行一条接口请求，变成一行一个步骤。

每行步骤有 `keyword、by、value、data、index` 这些字段。`keyword` 是动作名，`by` 和 `value` 描述元素，`data` 填输入或业务参数。表里看大概是这样：

```text
keyword    by      value                    data
open       -       -                        -
input      xpath   //input[@placeholder='账号']   {"username":"your-user"}
click      xpath   //span[.='登 录']        -
```

## 一条用例多行步骤

读 Excel 时，`id` 不为空就是一条新用例，后面的行 `id` 留空，当成当前用例的步骤追加进去。工作簿里所有 sheet 都会读，模块靠 `feature` 区分。这样一个场景的步骤能一直往下写，不用把每个动作拆成独立 case。

执行时遍历步骤，用 Jinja2 把 `data` 里的变量渲染掉，再按 `keyword` 找方法。基础操作、断言、业务关键字分在三个类里，用 `hasattr` 找同名方法：

```python
for obj in (keywords, assert_keywords, business_keywords):
    if hasattr(obj, step["keyword"]):
        func = getattr(obj, step["keyword"])
        func(step)
        break
else:
    raise AttributeError(f"未找到关键字：{step['keyword']}")
```

找不到关键字直接抛出来，比在代码里堆一长串 `if/elif` 好维护。每个关键字方法套了一层 `kw_step` 装饰器，Allure 步骤名和日志里会带上步骤编号和描述。

## 数据准备和登录

UI 用例很依赖初始数据，所以 `run.py` 跑之前会执行初始化 SQL 和存储过程，把仓库、库区、物料这些前置数据建好，跑完再清理。

登录这种重复动作封装成了业务关键字，Excel 里 `data` 传账号密码验证码的字典，一步完成。元素等待统一用 `WebDriverWait`，没上隐式等待，免得两个等待叠在一起把超时拉长。

## 踩到的地方

- 表格里的字典字符串还是用 `eval` 转，写错就报语法错。
- 用例一长，行数跟着涨，定位一个失败的步骤要翻表。
- 有原生文件对话框的用例，`input[type=file]` 的 `send_keys` 不生效，又补了一套 pyautogui 的点击方式。

这个框架现在还在用，后面改了哪些地方再补。
