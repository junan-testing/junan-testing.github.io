---
title: 点了暂停再继续，任务跑了一下又停了
date: 2026-12-23 13:16:00
cover: /img/covers/jobmate-pause-resume.jpg
categories:
  - UI 自动化
tags:
  - JobMate
  - 状态机
  - 并发
---

JobMate 的海投任务支持暂停后继续。12 月 23 日 v2.9.7 修的一个问题是：按了暂停，再点继续，任务跑一下就又停了。

代码在 `AutomationEngine.kt` 里。任务、同步、追聊、手动发送共用一把 `runLock`，围绕暂停有三处竞态。

## 旧任务还没收尾，新任务就开始

`startTask` 原来直接用 `runLock.tryLock()`，拿不到锁就提示“已有任务在运行”。暂停只是设了 `cancelRequested`，旧任务还要做收尾、关页面、释放锁，这时点继续，tryLock 直接失败，状态就卡在暂停上。

改法是把要启动的 `taskId` 先记进 `pendingStartTaskId`，然后在协程里等锁，最多等 6 秒：

```kotlin
val locked = withTimeoutOrNull(6_000) {
    runLock.lock()
    true
} ?: false
```

拿到锁再设 `currentTaskId`，执行任务；`finally` 里只清理自己的状态，并释放锁。超时仍然提示有任务在跑，但至少给旧任务留出了收尾时间。

## 暂停请求在启动时被清掉

原来的 `executeTask` 一进来就把 `cancelRequested` 置回 false。用户在任务启动阶段的检查还没结束时点暂停，这个请求会被直接覆盖掉，于是任务照常运行，或者马上又停。

现在 `cancelRequested` 只在 `startTask` 里、拿到锁之前清零；`executeTask` 开头先看它，如果已经是 true，就把状态落成 PAUSED 直接返回，不再往下跑。

## 暂停写了旧状态

`pauseTask` 里如果任务不是当前正在跑的那个，原来是直接异步写 PAUSED。可能上一轮暂停请求这时才执行，刚好把一个刚恢复成 RUNNING 的任务又写回暂停。

现在写之前先读当前状态，只有还是 RUNNING 才改 PAUSED。

## 暂停后把页面恢复

还有一个小改动：用户取消时，用最多 5 秒把招聘 App 恢复到职位列表：

```kotlin
withTimeoutOrNull(5_000) { adapter.recoverToJobList(driver) }
```

否则点“继续投递”时人还停在聊天页或岗位详情页，继续逻辑得先猜当前在哪。恢复失败也不影响取消本身。

这三处都是状态和时序的问题，单测不容易覆盖，靠的是实际点。这次改动把 `pendingStartTaskId`、`cancelRequested` 和任务状态三者的写入顺序理了一遍。
