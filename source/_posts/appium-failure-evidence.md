---
title: Appium 用例挂了光有截图不够
date: 2026-12-26 21:06:00
cover: /img/covers/appium-failure-evidence.jpg
categories:
  - UI 自动化
tags:
  - Appium
  - pytest
  - Allure
  - 失败现场
---

Appium 用例挂掉只留一张截图，经常说明不了问题。点「提交」没反应，截图里按钮还在，看不出是点击没生效、页面在转圈，还是 Toast 刚消失。我想看的是失败前那两三秒。

[appium-po-framework](https://gitee.com/junan-testing/appium-po-framework) v2.3.0 给失败的设备用例留三样：截图、页面结构、一段转成 GIF 的录屏。录屏在用例开始前就开，`start_recording_screen(timeLimit=600, forceRestart=True)`，失败停掉转 GIF，通过丢弃。等失败再录，现场已经没了。`forceRestart` 防上个用例没停干净，600 秒上限防卡死占内存。

不留 MP4，体积大，Allure 里点开还要下载。2fps、宽 480、128 色的 GIF 够看清页面动没动、按钮点没点到、Toast 何时消失。ffmpeg 用 `imageio-ffmpeg` 自带的，不用系统装。

录屏在 `pytest_runtest_makereport` 里停，不放 fixture 的 teardown：setup 阶段就失败时（设备连不上、App 没启动）teardown 不一定跑，hook 里把 setup 失败也算进去。转 GIF、附加报告这些步骤自己出错就 catch 掉只打日志，附加证据失败不能盖掉真正的用例错误，原始异常栈要完整保留。

截图同时写 Allure 和本地 `screenshot/`，文件名带用例名和时间，Windows 非法字符换下划线、截到 80 字符。页面结构单独一个附件：截图看长什么样，page source 看当时有哪些控件、id 和文案，配合定位器多候选，能对出是哪一级候选找错了还是根本没找到。

录屏有成本，配置里有 `screen_record_on_failure` 开关和 fps、宽度、颜色数，低配机器可以关；截图和页面结构开销小，默认开。本地留一份是因为 Allure 不一定打得开、CI 产物会过期，代价是目录越堆越大要定期清。现在排偶现问题先翻 GIF 看卡在哪一步，再对 page source，截图确认最后画面，不少问题本地就能复现。
