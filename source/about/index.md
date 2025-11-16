---
title: 关于
date: 2026-12-26 00:00:00
type: about
---

## 你好，我是 JunAn

软件测试工程师，做了四年。Web、App、小程序都测过，路线大致是：功能测试 → 接口联调 → 接口自动化 / UI 自动化 → 测试工具开发。

我对「把重复劳动做成工具」这件事有执念。录制回放、定位兜底、失败留痕、报告生成——凡是每周都要手动做第二遍的事，我都想先问一句：能不能让它自己跑？

## 现在在折腾什么

**UI探针（UiProbe）** 是手上最主要的项目：一个跑在 Android 手机本地的 UI 自动化辅助工具。最初只是想方便地看控件，后来录制、回放、流程编排、定时执行、导出 Python 代码都长了进去。真正费时间的不是功能，而是稳定性细节——滚动合并、重复点击去重、系统窗口过滤、旧流程的定位降级。处理掉这些，导出的脚本才有人愿意用。

**自动化框架** 这边，把 Appium 的 Page Object 框架重写过一遍：定位器做成多候选 + 兜底，失败时留下截图和页面结构，录屏改成失败才转 GIF。平台日常维护几百个接口自动化脚本，核心流程接进 Jenkins 之后，回归从三天缩到半小时左右；压测时配合 Grafana 和数据库指标，参与解决过连接池和慢 SQL 的问题。

**AI × 测试** 是接下来想认真探索的方向：用 AI 生成和维护测试用例、分析失败日志、辅助定位元素、把需求文档变成可执行的检查清单。这个博客会记录探索过程，能跑起来的小工具会直接放到站点的「工具」页里，在线就能试。

## 做过的工具

| 项目 | 是什么 |
| --- | --- |
| [UI探针 UiProbe](https://github.com/junan-testing/uiprobe) | Android 本地 UI 自动化辅助工具：控件探查、流程录制回放、编排、定时任务、变量管理，录制默认 resource-id 优先 |
| [Appium PO Framework](https://github.com/junan-testing/appium-po-framework) | pytest + Appium 的 Page Object 移动端 UI 自动化框架 |
| [kdt-excel-pytest](https://github.com/junan-testing/kdt-excel-pytest) | Excel 关键字驱动的接口自动化框架：requests + Pytest + Allure + Jenkins + Docker |
| [kdt-ui-auto-framework](https://github.com/junan-testing/kdt-ui-auto-framework) | 关键字驱动的 Web UI 自动化框架 |
| [ihrm-api-test-framework](https://github.com/junan-testing/ihrm-api-test-framework) | 接口自动化测试框架（Python + unittest + requests） |
| [dubbo-api-test](https://github.com/junan-testing/dubbo-api-test) | Dubbo 接口测试练习：DubboClient 调用与服务封装 |

代码主要在 [GitHub · junan-testing](https://github.com/junan-testing)，Gitee 上也有一份：[gitee.com/lyh53](https://gitee.com/lyh53)。

## 常用技术栈

- **语言**：Python 为主，Java / Kotlin 写 Android 工具
- **接口自动化**：requests、pytest、Allure、Jenkins、Docker
- **UI 自动化**：Appium、Selenium、Android 无障碍服务
- **性能与排查**：JMeter、Grafana、慢 SQL 与连接池分析
- **正在探索**：大模型在用例生成、日志分析、元素定位上的落地方式

## 这个博客写什么

问题解决完很快就忘了，过几个月再遇到只能重新查一遍。所以把过程记下来：当时怎么想的、试了什么、最后为什么这么定。

尽量避开「是什么、有什么用」的入门内容，也不复述文档。更想写的是某个做法背后的取舍，以及它后来哪里出了问题。目前主要写三类：UI 自动化与定位策略、测试工程化与质量门禁、工具开发复盘；之后会加上 AI × 测试的探索记录。

## 联系

- 邮箱：liuyuhao_test@163.com
- GitHub：[github.com/junan-testing](https://github.com/junan-testing)
- 博客仓库：[junan-testing.github.io](https://github.com/junan-testing/junan-testing.github.io)，文章问题或建议欢迎提 Issue
