---
title: Appium PO 框架的第一版
date: 2026-12-13 21:26:00
cover: /img/covers/appium-po-first-version.jpg
categories:
  - UI 自动化
tags:
  - Appium
  - pytest
  - Page Object
---

12 月 25 日把 [appium-po-framework](https://gitee.com/junan-testing/appium-po-framework) 整理成了 v1.0.0。目标不复杂：Page Object 管页面，pytest 管用例，Allure 看结果，失败时留下截图和页面结构。

## 页面类只放定位器和动作

等待、点击、输入、滑动统一放在 `BasePage`。全用显式等待，不开隐式等待，免得两种超时叠在一起。元素不在页面对象里缓存，每次动作重新找，降低 stale element 的概率。

滑动没用 `driver.swipe()`，Appium-Python-Client 6.x 里它已经弃用，换成 W3C 的 ActionBuilder 加 touch pointer。

```python
from pages.login_page import LoginPage

def test_login(driver_handler):
    page = LoginPage(driver_handler).wait_loaded()
    page.login("user", "pass")
```

## 配置和 pytest

`AppiumConfig` 是不可变对象，优先级从高到低：命令行、`APPIUM_*` 环境变量、配置文件、默认值。平台、服务地址、超时都会校验，`NO_RESET` 和 `FULL_RESET` 同时开这种冲突直接报错。

pytest 注册了 `unit / device / smoke / regression` 几个 marker。带 `device` 的用例，没传 `--run-device` 就自动跳过，本地改代码不用起模拟器。单元测试用 `FakeDriver` 代替真设备，大部分逻辑能脱离手机跑。

## 当天又调了一遍目录

v1.0.0 发完，又按现有 kdt 框架的目录习惯理了一遍：`config / core / pages / utils / testcases`，配置改回 `environment.ini`，夹具名和产物目录也统一。原来那套自己用还行，放一起维护就是两种风格。

另外给 `run.py` 加了 `doctor` 和 `check`：

```text
python run.py doctor    # 查 Python 包、Appium、adb、Allure 和服务
python run.py check     # 校验版本号、CHANGELOG、版本文档和 README
```

版本号、更新日志和文档对不上就不发，这个习惯从这时候定下来。

## 还没做的

失败时有截图和 page source，但页面是动态的，一张静态截图看不出前后操作。录屏是第二天补的。
