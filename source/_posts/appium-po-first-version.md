---
title: Appium PO 框架的第一版
date: 2026-12-25 18:40:00
categories:
  - UI 自动化
tags:
  - Appium
  - pytest
  - Page Object
---

12 月 25 日把 [appium-po-framework](https://gitee.com/lyh53/appium-po-framework) 整理成了 v1.0.0。目标不复杂：用 Page Object 管页面，用 pytest 管用例，用 Allure 看结果，失败时把截图和页面结构留下来。

## BasePage 管着等待和手势

页面类只放定位器和业务动作，等待、点击、输入、滑动统一在 `BasePage` 里。等待全部用显式等待，不开隐式等待，免得两种超时叠在一起。元素不在页面对象里缓存，每次动作重新找，减少 stale element 的概率。

滑动没有用 `driver.swipe()`，Appium-Python-Client 6.x 里它已经弃用，改用 W3C 的 ActionBuilder 加 touch pointer。

```python
from pages.login_page import LoginPage

def test_login(driver_handler):
    page = LoginPage(driver_handler).wait_loaded()
    page.login("user", "pass")
```

## 配置和 pytest

`AppiumConfig` 是不可变对象，优先级从高到低是命令行、`APPIUM_*` 环境变量、配置文件、默认值。平台、服务地址、超时都校验一遍，`NO_RESET` 和 `FULL_RESET` 同时开这种冲突直接报出来。

pytest 这边注册了 `unit / device / smoke / regression` 几个 marker。带 `device` 标记的用例，没传 `--run-device` 就自动跳过，本地改代码时不用起模拟器。单元测试用 `FakeDriver` 顶替真设备，大部分逻辑都能脱离手机跑。

## 当天做的调整

v1.0.0 刚发完，又按现有 kdt 框架的目录习惯重构了一遍：`config / core / pages / utils / testcases`，配置改回 `environment.ini`，夹具名和产物目录也统一。原先那套路子自己用还行，放一起维护就是两套风格。

另外加了 `run.py` 的 `doctor` 和 `check`：

```text
python run.py doctor    # 查 Python 包、Appium、adb、Allure 和服务
python run.py check     # 校验版本号、CHANGELOG、版本文档和 README
```

发版门禁这一步是给自己立的规矩：版本号、更新日志和文档对不上，就不发。

## 留下的问题

失败时已经有截图和 page source，但页面是动态的话，一张静态截图还是看不出前后操作。录屏是后面接着加的事。
