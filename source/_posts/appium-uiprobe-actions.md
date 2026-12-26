---
title: UI探针导出的脚本，要在 Appium 框架里跑
date: 2026-12-26 16:20:00
cover: /img/covers/appium-uiprobe-actions.jpg
categories:
  - UI 自动化
tags:
  - Appium
  - UI探针
  - Page Object
---

UI探针现在能导出 Page Object 和 pytest 用例，但导出的代码要真的能在 [appium-po-framework](https://gitee.com/lyh53/appium-po-framework) 里跑。12 月 26 日下午补的就是这一层：动作、目录和导入都对上。

对齐的基线写在 `docs/uiprobe-compat.md` 里：UI探针 `main` 的 `71aecd6`（v2.16.0 开发版），动作来源是 `ActionCatalog.java` 的 59 个动作，框架是 v2.3.0。

## 导出的文件长什么样

流程导出成 `pages/<slug>_page.py`，生成的页面类继承 `BasePage`；用例导出成 `testcases/test_<slug>.py`，用 `driver_handler`、`page_timeout` 和 `device` 标记。框架这边补了这些方法：

- `BasePage`：`click`、`type_text`、`swipe`、`save_screenshot`、`scroll_to`、`wait_visible`、`wait_clickable`、`get_text`、`is_visible`、`is_present`、`get_attribute`
- 页面类里生成的辅助方法：`_first_visible`、`_any_visible`、`_tap_fallback`

59 个动作的落点列了一张表。点击、输入、滑动、返回、启动应用这些落在 `BasePage`；断言落在 `Assertions`；取值存变量落在 `VariableContext`；if、循环、遍历、子流程这些流程控制，交给 Python 和 pytest 表达；还有少数系统页面动作需要应用或 ROM 对应的页面对象，表里单独标了。

## Appium 6 删了 start_activity

导出的启动应用步骤还在调 `driver.start_activity(package, activity)`，但 Appium-Python-Client 6 已经把这个方法删了。改导出代码也行，不过框架这边统一补更省事：`utils/driver_utils.py` 里加了 `install_appium6_compat()`，给 driver 挂一个兼容方法，内部走：

```python
driver.execute_script(
    "mobile: startActivity",
    {"component": f"{app_package}/{app_activity}"},
)
```

这样旧导出文件不用跟着改；新导出的脚本也走同一个口子。

## 单元测试怎么做的

这次加的测试大多跑在 `FakeDriver` 上，不需要设备：`test_uiprobe_compat.py` 检查动作和变量的衔接，`test_base_page_actions.py` 覆盖 BasePage 的动作，`test_assertions.py`、`test_image_utils.py`、`test_variable_utils.py`、`test_driver_utils.py` 各管一块。

这块的难处不在动作数量，而在导出的代码和框架里的行为要对得上。导出用的是字符串模板，动作名或参数一改，框架不报错，跑到真机上才发现点不到。所以兼容文档和测试都跟着版本走，改动作先把表对一遍。
