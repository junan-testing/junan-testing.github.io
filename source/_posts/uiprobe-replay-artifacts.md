---
title: UI探针录制闪崩，根因在图标路径
date: 2026-12-25 20:20:00
cover: /img/covers/uiprobe-replay-artifacts.jpg
categories:
  - 测试工程化
tags:
  - 复盘
  - 静态审查
  - 质量门禁
---

测试工具本身也是代码。出问题时往往比被测系统更隐蔽：它是“测别人的”，我们容易默认它可靠。这篇记 UI探针 v2.4.1 的一次闪崩，以及为什么后来把规则写进了静态审查。

## 现象

用户反馈两件事一起出现：

- 无障碍服务提示「服务出现故障」
- 点击录制流程或展开录制悬浮面板时直接闪崩

看着是两件事，实际是一个问题。

## 定位

在 Android 14 模拟器上装 v2.4.0，开无障碍，点「开始录制」，再点悬浮球展开面板，复现。崩溃栈指向一个看着跟业务无关的异常：

```text
FATAL EXCEPTION: main
Resources$NotFoundException: Drawable ...:drawable/ic_undo
Caused by: IllegalArgumentException: a needs to be followed by a multiple of 7 floats.
However, 10 float(s) are found.
```

根因在矢量图标的 `pathData`。Iconsax Bulk 的原始写法里，弧命令 `a` 的 0/1 标记和坐标粘在一起：

```text
a4.26 4.26 0 003.54 6.61
```

Android 的 PathParser 按完整浮点数解析参数，弧命令要一组 7 个 float；这里 0/1 标记被当成了浮点数，参数组错位，加载 `ic_undo` 时抛异常。

## 为什么显示成“无障碍服务故障”

`UiProbeService` 跟 `MainActivity`、`OverlayController` 在同一个进程。主线程加载图标崩了，整个进程死掉，系统就把无障碍服务判为故障，尝试重启。

所以不是无障碍服务自己有 bug，是同进程里任何一处崩溃都会把它拖下水。这对测试工具是个约束：UI 资源加载失败不能让异常冒到主线程。

## 修了三层

1. **数据层**：34 个 Bulk 图标加启动图标，共 73 条 `pathData` 按 Android PathParser 的规则规范化，命令和参数、弧标记和坐标之间都用空格分开。
2. **容错层**：图标加载统一加异常兜底，失败时降级成纯文字，记 `Log.w`，不再抛到主线程。
3. **门禁层**：静态审查加两条规则——对 `res/drawable/*.xml` 的全部 `pathData` 做严格语法校验；要求图标加载处有异常兜底。

第 3 层是这次复盘最重要的产出。缺陷能修，规则能防它再来一次。

## 测试工具自己的门禁

测试工具的质量问题有两个传播特点：

- 隐蔽：工具挂了，报告可能还是全绿，因为根本没跑到。
- 放大：定位器、回放引擎里一个边界错误，会让几十条用例一起假阳性或假阴性。

所以定了六类检查，每次改动都要过：

| 类别 | 关注点 |
| --- | --- |
| UI | 主题 token、控件规格、可读性 |
| 功能 | 状态机、定位匹配、JSON 兼容、回放决策 |
| 兼容性 | API 版本、权限、Android 12+ 行为差异 |
| 易用性 | 操作反馈、撤销、返回链路 |
| 性能 | 节点/深度上限、事件合并、截图节流 |
| 安全 | 不联网、不导出组件、不记录密码 |

静态审查、全量单测、编译、Lint、打包，统一入口跑完，不靠人记。

后来每次加依赖库、图标资源或系统 API，我都会先想一句：加载失败时会发生什么。

项目与规范：[UI探针 UiProbe](https://gitee.com/lyh53/uiprobe) · [测试规范](https://gitee.com/lyh53/uiprobe/blob/main/docs/%E6%B5%8B%E8%AF%95%E8%A7%84%E8%8C%83.md)
