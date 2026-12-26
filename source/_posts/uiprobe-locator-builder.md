---
title: 录下来的 XPath，是从控件树里算出来的
date: 2026-12-25 17:40:00
cover: /img/covers/uiprobe-locator-builder.jpg
categories:
  - UI 自动化
tags:
  - UI探针
  - 定位器
  - XPath
---

UI探针现在录一条流程，会顺手把每个控件的 XPath 和 UiSelector 生成出来，不用再手动拼。12 月 25 日下午加的这块，实现在 `LocatorBuilder.java` 里。

控件树的节点能拿到的属性就那几样：`resource-id`、无障碍描述、文本、类名。可用的属性组合按固定顺序试：

```java
private static final int[] CHOICE_ORDER = {
        ID, ID | DESC, ID | TEXT, ID | CLASS,
        DESC, DESC | TEXT, DESC | CLASS,
        TEXT, TEXT | CLASS,
        CLASS,
        ID | DESC | TEXT, DESC | TEXT | CLASS,
        ID | DESC | CLASS, ID | TEXT | CLASS, ID | DESC | TEXT | CLASS
};
```

从单个属性开始，再到两两组合、三个、四个。找到在当前这棵无障碍树里唯一的条件就停，生成最简单的选择器。比如一个按钮的 id 唯一，结果就是：

```text
//*[@resource-id='com.demo:id/btn_login']
new UiSelector().resourceId("com.demo:id/btn_login")
```

只有一个“保存”文本唯一时，就只写 `//*[@text='保存']`，不再把 id 也塞进去。测试里专门有一条 `uniqueTextIsPreferredOverRepeatedIdCombination` 覆盖这种情况：有单独可用的属性，就别用组合。

## 单个属性不唯一的时候

比如页面上几个容器共用同一个 id，按钮的文本又重复。这时先找唯一的祖先节点，用它做上下文；实在找不到，再退回序号：

```text
(//*[@class='android.widget.Button'])[2]
new UiSelector().className("android.widget.Button").instance(1)
```

序号和实例下标差一位，UiSelector 的 `instance` 从 0 开始。这些也都在 `LocatorBuilderTest` 里断言过：组合属性只在没有单个唯一属性时用，重复文本走唯一的祖先，完全相同的节点才用位置。

## 只保证“当前页唯一”

代码注释里写得很明白：这里的唯一，仅限本次捕获到的无障碍树。真到 Appium 的页面源里，这条 XPath 是否还唯一，得再验证。所以生成结果带了 `xpathStable` 和 `selectorStable` 两个标记，标明这一条是靠唯一属性算出来的，还是靠序号兜底的。回放拿到后也能据此决定先试哪个。

祖先路径 `ancestorPath` 也一起存了，比如 `FrameLayout > LinearLayout`。真出问题时，对着这个路径和控件树，能知道当时是从哪个容器里找到它的。

这块逻辑不碰设备，只吃 `ProbeTree`。`scripts/audit.py` 里还加了对应的审查规则，后面再改选择器生成，至少单测和审查能先拦一遍。
