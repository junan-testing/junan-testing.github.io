---
title: UI探针脚本导出到 Appium
date: 2026-12-21 21:57:00
cover: /img/covers/appium-uiprobe-actions.jpg
categories:
  - UI 自动化
tags:
  - Appium
  - UI探针
  - Page Object
---

UI探针能导出 Page Object 和 pytest 用例，但导出的代码得真能在 [appium-po-framework](https://gitee.com/junan-testing/appium-po-framework) 里跑。12 月 26 日补的就是这一层，动作、目录、导入都对上。基线写在 `docs/uiprobe-compat.md`：UI探针 main 的 `71aecd6`（v2.16.0 开发版），动作来自 `ActionCatalog.java` 的 59 个，框架 v2.3.0。

流程导出成 `pages/<slug>_page.py`，页面类继承 `BasePage`；用例导出成 `testcases/test_<slug>.py`，用 `driver_handler`、`page_timeout` 和 `device` 标记。框架补了 `click`、`type_text`、`swipe`、`scroll_to`、`wait_visible`、`get_text` 等方法，页面类里还有 `_first_visible`、`_tap_fallback` 这类辅助方法。59 个动作列了一张落点表：点击输入滑动在 `BasePage`，断言在 `Assertions`，取值存变量在 `VariableContext`，if、循环、子流程交给 Python 和 pytest，少数系统页面动作单独标了需要对应页面对象。

踩到一个版本问题：导出的启动应用还在调 `driver.start_activity`，Appium-Python-Client 6 已经删了这个方法。改导出代码也行，框架统一补更省事，`utils/driver_utils.py` 加 `install_appium6_compat()` 给 driver 挂兼容方法，内部走 `mobile: startActivity`，旧导出文件不用改，新脚本走同一个口子。

测试大多跑在 `FakeDriver` 上不用设备，`test_uiprobe_compat.py` 查动作和变量衔接，其余几个文件各管一块。难处不在动作数量，在导出的代码和框架行为要对得上：导出是字符串模板，动作名或参数一改框架不报错，跑到真机才发现点不到。所以兼容文档和测试跟着版本走，改动作先把表对一遍。
