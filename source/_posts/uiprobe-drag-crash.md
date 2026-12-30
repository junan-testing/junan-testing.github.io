---
title: 拖完步骤松手就闪崩，问题出在事件还没走完
date: 2026-12-25 21:33:00
cover: /img/covers/uiprobe-drag-crash.jpg
categories:
  - UI 自动化
tags:
  - UI探针
  - 闪崩
  - 复盘
---

12 月 26 日凌晨修的 v2.13.1。现象是拖步骤排序、把步骤拖进文件夹、拖编排引用，松手时都有可能闪崩。拖动被屏幕滚动或窗口切换打断时，`ACTION_CANCEL` 和 `ACTION_UP` 走的还是同一个分支。

## 根因

两个入口最后都走到 `rebuildFlowView()`：

- 触摸回调 `ACTION_UP` → `flow.moveStep` → `rebuildFlowView`
- 文件夹的 `DragEvent.ACTION_DROP` → `handleFolderDrag` → `rebuildFlowView`

`rebuildFlowView` 里第一步是 `contentFrame.removeAllViews()`。问题在于，这时候 `ACTION_UP` 或 `ACTION_DROP` 还在事件分发里，框架正在用这个子视图接收事件；把它移掉之后，`ViewGroup.dispatchDragEvent` 回收 `DragEvent` 时目标已经没了，抛 NPE。编排页的 `attachRefDragHandle` 也一样，在 `ACTION_UP` 里同步调了 `rebuildWorkflowView()`。

顺手还查出三处相关的问题：

- `ACTION_CANCEL` 和 `ACTION_UP` 共用了一个分支。系统滚动或窗口切换把拖动打断时，也会提交一次错误排序。
- 松手后没有把父容器的 `requestDisallowInterceptTouchEvent` 恢复成 false。
- 撤销条的回调拿着重建前的 `Flow` / `Step` 对象，页面已经重建，撤销操作落在旧对象上。

## 怎么改的

视图重建从回调里挪出去，改用 `contentFrame.post(...)`，等这一轮事件分发结束再执行；执行前检查 `isFinishing()` 和 `isDestroyed()`。文件夹拖放的 `ACTION_DROP` 同样延后重建，数据先保存，视图后刷新。

`ACTION_CANCEL` 单独处理：只还原 `translationY` 和 `elevation`，不提交排序；不论 `ACTION_UP` 还是 `ACTION_CANCEL`，都要把父容器的触摸拦截复位。撤销和取消添加这类回调不再持有步骤对象，换成 `Flow.findById()`，每次按 id 取当前列表里的 `Flow`。

## 验证到哪一步

`scripts/audit.py` 加了两条规则 PF-16、PF-17，检查拖拽和手势之后是否有延后重建；六类审查 151 条全过，单元测试 114 项通过（新增 `findByIdReturnsCurrentFlowAfterReload`），Lint 和打包也过了。

真机上的拖动步骤、拖到文件夹、`ACTION_CANCEL`、撤销排序，还有长列表和悬浮窗同时显示时的手势归属，当时写的是还需要真机复测。单测能覆盖回调是否延后、对象是否按 id 取，覆盖不了手指和系统手势之间的争抢。
