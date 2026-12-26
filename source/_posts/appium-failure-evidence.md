---
title: Appium 用例挂了，光截图不够
date: 2026-12-26 20:30:00
categories:
  - UI 自动化
tags:
  - Appium
  - pytest
  - Allure
  - 失败现场
---

Appium 用例挂掉，只留一张截图，很多时候说明不了问题。

比如点“提交”没反应，截图里按钮还在那儿，看不出是点击没生效、页面还在转圈，还是上一次点击弹的 Toast 刚消失。这种时候我想要的不是某一帧，而是失败前那两三秒发生了什么。

[appium-po-framework](https://gitee.com/lyh53/appium-po-framework) v2.3.0 给失败的设备用例留了三份现场：失败截图、当时的页面结构、一段转成 GIF 的录屏。

## 录屏在用例开始前就开着

带 `device` 标记的用例，开始前调用 Appium 的 `start_recording_screen`，失败时停掉转成 GIF，通过就丢弃。等到失败再录，现场已经没了。

```python
driver.start_recording_screen(timeLimit=600, forceRestart=True)
```

`forceRestart=True` 是防止上一个用例没停干净，这次录到的是它的尾巴。`timeLimit` 给 600 秒，正常用不到，主要防某个用例卡死后录屏一直占着设备内存。

不直接留 MP4，是因为体积大，Allure 里点开还得先下载。排查定位问题，2fps 的 GIF 大多够用：页面在动，按钮有没有被点到，Toast 什么时候消失，都能看出来。转换参数是 2fps、宽 480、128 色，用 ffmpeg 的 palettegen 压一下颜色数。ffmpeg 不要求系统安装，`imageio-ffmpeg` 自带一份，少一个环境依赖。

## 停止的时机

录屏在 `pytest_runtest_makereport` 里停，不是写进 fixture 的 teardown：

```python
@pytest.hookimpl(hookwrapper=True, tryfirst=True)
def pytest_runtest_makereport(item, call):
    outcome = yield
    report = outcome.get_result()
    if getattr(item, "screen_recording_active", False) and (
        report.when == "call" or (report.when == "setup" and report.failed)
    ):
        finish_screen_recording(item, report)
```

这样做，是因为 fixture 在 setup 阶段就失败时（设备连不上、App 没启动），teardown 不一定按预期跑。hook 里把 `setup` 失败也算进去，已经开着的录屏能停掉，不会给下一次留残留。

录屏、转 GIF、附加报告这几步自己也会出错。ffmpeg 路径找不到、转换超过 300 秒、写文件失败，我都 catch 掉只打日志。附加证据失败不能把真正的用例错误盖掉，失败报告里最该完整保留的是原始异常栈。

## 截图和页面结构

失败截图同时写到 Allure 和本地 `screenshot/`，文件名是 `失败截图_用例名_时间.png`。用例名常带参数化的中括号，Windows 下非法字符是 `< > : " / \ | ? *`，文件名里统一换成下划线，长度截到 80 字符，免得路径过长。

页面结构是另一个附件：

```python
allure.attach(driver.page_source, name=f"失败页面结构 - {item.name}",
              attachment_type=allure.attachment_type.TEXT)
```

两者的用处不一样。截图回答“看起来什么样”，page source 回答“当时页面上有哪些控件、id 和文案是什么”。配合定位器的多候选和兜底，失败时能对照出是哪一级候选把元素找错了，还是根本没找到。

## 开关和代价

录屏有成本，帧率再低也在持续读屏。配置里留了 `screen_record_on_failure` 开关，还有 fps、宽度、颜色数几个参数，低配机器上可以关。截图和页面结构默认开着，开销小得多。

本地留一份，是因为 Allure 报告不一定每次都能打开，CI 产物会过期，下载也慢。文件留在 `screenshot/`、`video/`，翻目录就能看。代价是目录越堆越大，得定期清。

现在排查偶现问题，我一般先翻 GIF，看界面卡在哪一步，再对照 page source 查当时的控件，截图用来确认最后看到的画面。很多偶现问题到这一步就能在本地复现，不用再回头找开发要日志。
