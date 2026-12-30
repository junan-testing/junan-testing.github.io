---
title: 照着接口那套，写了版 Web UI 自动化
date: 2025-12-08 23:12:00
cover: /img/covers/webui-kdt-first-version.jpg
categories:
  - UI 自动化
tags:
  - Selenium
  - pytest
  - 关键字驱动
---

12 月初开始写 Web UI 的关键字驱动框架，仓库在 [kdt-ui-auto-framework](https://gitee.com/junan-testing/kdt-ui-auto-framework)。和接口那套一样，用例还是放在 Excel 里，只是从一行一条接口请求，变成一行一个步骤。

每行有 `keyword、by、value、data、index` 几个字段。`keyword` 是动作名，`by` 和 `value` 定位元素，`data` 填输入或业务参数。表里大概是这样：

```text
keyword    by      value                    data
open       -       -                        -
input      xpath   //input[@placeholder='账号']   {"username":"your-user"}
click      xpath   //span[.='登 录']        -
```

## 一条用例占多行

读 Excel 时，`id` 不为空就是一条新用例，后面的行 `id` 留空，算当前用例的步骤。工作簿里所有 sheet 都读，模块用 `feature` 区分。这样一个场景可以一直往下写步骤，不用拆成一条条独立的 case。

执行时遍历步骤，Jinja2 把 `data` 里的变量渲染掉，再按 `keyword` 找方法。基础操作、断言、业务关键字分在三个类里，靠 `hasattr` 找同名方法：

```python
for obj in (keywords, assert_keywords, business_keywords):
    if hasattr(obj, step["keyword"]):
        func = getattr(obj, step["keyword"])
        func(step)
        break
else:
    raise AttributeError(f"未找到关键字：{step['keyword']}")
```

找不到就直接抛错，比堆一长串 `if/elif` 好维护。每个关键字方法外面套了 `kw_step` 装饰器，Allure 步骤名和日志里会带上步骤编号和描述。

## 前置数据和登录

UI 用例依赖初始数据，所以 `run.py` 跑之前会先执行初始化的 SQL 和存储过程，把仓库、库区、物料这些数据建好，跑完再清理。

登录这种重复动作做成了业务关键字，Excel 的 `data` 里传账号密码验证码的字典，一步完成。等待统一用 `WebDriverWait`，没开隐式等待，免得两个超时叠在一起，把等待时间拉长。

## 踩到的地方

- 表格里的字典字符串还是 `eval` 转，写错就报语法错。
- 用例一长，行数跟着涨，失败的步骤要翻半天表。
- 有原生文件对话框的用例，`input[type=file]` 的 `send_keys` 不生效，又补了 pyautogui 点击的方式。

这个框架现在还在用，后面改了哪些再补。
