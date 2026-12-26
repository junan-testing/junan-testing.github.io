---
title: 动作补到 59 个之后，步骤编辑改成了分类树
date: 2026-12-26 15:40:00
cover: /img/covers/uiprobe-actions-step-tree.jpg
categories:
  - UI 自动化
tags:
  - UI探针
  - 动作目录
  - 步骤树
---

UI探针一开始只有十来个动作，添加步骤是一列平铺的选项。12 月 26 日下午把动作补到 59 个之后，这列选项就放不下了：长按要填时长，双指缩放要两组坐标，等待和断言各有条件，流程控制还要带子步骤。

现在的做法是拆成六类：基础操作、应用操作、等待与断言、变量与数据、设备与交互、流程控制。展开时一次只开一类，上面可以按步骤名搜索。

## 动作的参数收进目录

`ActionCatalog.java` 里每个动作是一条记录：id、显示名、要不要定位器、参数列表。参数有 key、label、类型、默认值。类型分了几种：

```java
static final String TEXT = "text";
static final String NUMBER = "number";
static final String DECIMAL = "decimal";
static final String MULTILINE = "multiline";
static final String CHOICE = "choice";
static final String LOCATOR = "locator";
static final String LOCATOR2 = "locator2";
static final String BOOL = "bool";
```

类注释写的是“添加步骤列表、参数编辑、卡片摘要和导出都以这份清单为唯一来源”。以前加一个动作，要同时改添加列表、参数编辑页、回放和导出；现在先在这里加，其他几处跟着读。

新增的动作里包括长按时长、双指缩放、拖拽、滑动查找、等待条件、各类断言、取值存变量、关闭弹窗、权限和通知、切换上下文和窗口、旋转、网络、定位、选图、上传、拍照、截图、录屏、脚本，还有 if、循环、遍历、子流程、失败策略和注释。参数会写进流程 JSON，回放时能力允许的动作执行，不允许的导出时跳过。

## 步骤卡片只展示当前动作要用的参数

动作多了以后，卡片上把参数全列出来会很长。v2.15.0 改成只显示当前动作必要的参数；比如点击（坐标）编辑时只剩 X 和 Y 两个输入框，删除坐标也会把 bounds、坐标备注和卡片上残留的位置显示一起清掉。

探查页的控件列表也加了属性搜索。可以搜文本、资源 ID、描述、类名、值、是否可点击和可输入；多个关键词按 AND 过滤，`text:`、`id:`、`desc:`、`class:` 这些前缀指定搜哪个字段。控件一多，靠滚动找太慢。

## 测试跟着目录走

这次新增了 `ActionCatalog` 的动作目录和参数持久化单元测试：默认值能不能填到步骤 JSON、读出来还是不是原来的类型。这一步不能只靠界面点，不然以后再加动作，漏掉参数序列化要到最后导出才看出来。

改动对应 12 月 26 日的 `fc3bf94`，后面紧接着两次是样式和导出协议的收尾。
