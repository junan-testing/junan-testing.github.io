---
title: 会话列表里的公司名，不一定是公司名
date: 2026-12-24 22:41:00
cover: /img/covers/jobmate-company-sanitizer.jpg
categories:
  - UI 自动化
tags:
  - JobMate
  - 无障碍
  - 文本解析
  - 单元测试
---

海投助手（[JobMate](https://gitee.com/lyh53/jobmate)）靠无障碍服务读 BOSS直聘和智联招聘的界面。消息页的会话列表是一行行文本，看起来像「姓名 · 公司｜职位 · 薪资 · 已读 · 最后一句话」。

这些行不一定对得上。列表行一错位，薪资、岗位名、聊天预览就可能被当成公司名。`15-25k`、`您好，我有4年软件测试经验`、`15薪 · 12月8日发布`，写进已投公司名单就没法看了。

12 月 24 日的 v2.14.0 改了会话和公司名的过滤，代码在 `core/CompanySanitizer.kt` 和 `core/HrNameSanitizer.kt`。

## 公司名怎么筛

`sanitizeCompanyName` 先去多余空白，长度不在 2 到 40 之间就返回空，然后查几类内容：

```kotlin
if (t == "公司信息未同步" || t == "暂无消息" || t == "未知公司") return ""
if (rangeSalaryRegex.containsMatchIn(t) || singleSalaryRegex.matches(t) ||
    salaryCountRegex.containsMatchIn(t) || looksLikeZhaopinMetaInfo(t)
) return ""
if (looksLikeJobTitle(t)) return ""
```

再往下是标点、聊天话术、`我/你/您/吗/呢` 这类字符，以及「我发送」「附件简历」「已读」「您好」这些聊天里常见的词。命中任何一个就丢掉，宁可空着。注释里写了目的：别让这些内容进已投公司名单。

## 岗位名要滤掉，公司名要留下

这块最容易错杀。`软件测试`、`测试工程师`、`Java开发`、`产品经理` 是岗位，要滤掉；`软件科技有限公司` 也含「软件」，但它是公司名。`looksLikeJobTitle` 除了精确匹配岗位表，还按「工程师、开发、测试、经理……」这些后缀判断，`软件科技有限公司` 不在里面。

边界都写进了测试：

```kotlin
@Test
fun rejectsJobTitleAsCompany() {
    assertEquals("", sanitizeCompanyName("软件测试"))
    assertEquals("", sanitizeCompanyName("测试工程师"))
    assertEquals("", sanitizeCompanyName("Java开发"))
    assertEquals("", sanitizeCompanyName("产品经理"))
    assertEquals("软件科技有限公司", sanitizeCompanyName("软件科技有限公司"))
}
```

同一个文件里也有正例：`瓦石能源`、`Oceanpayment`、`广州星火无限游戏科技` 原样返回，前后带空格的先去空格再比。

## HR 名字同样会误抓

会话列表里该放联系人的位置，经常出现 `[已读]`、`有交换`、`聊天记录`、`活动通知`，或者岗位名。`sanitizeHrName` 用拒绝字符表加精确、包含匹配过滤，也会拒绝「您」「你」「我」开头的文本。`王经理`、`李主管` 这种三个字以内的昵称保留，长一点的「产品经理」按岗位名滤掉。

## 两种解析路径

BOSS 的会话列表在无障碍里有时是一整行合并文案，比如：

```text
朱女士 · Oceanpayment | 测试工程师 · 12-15K · [已读] · 您好，我有4年软件测试经验…
```

`parseMergedTexts` 按 `·` 拆开，用 `[已读]` 这类前缀判断最后一句话是不是我方发的。另一种形态是每个字段一个节点，就按屏幕纵坐标聚合成行，优先用 `X女士/X先生` 识别姓名。两条路径最后都要过一遍清洗函数，不各写一份过滤。

同步那边还有一个改动：同步完成后，会删掉该账号平台下已经不在平台列表里的旧会话。

## 为什么拆成纯函数

过滤规则零碎，但都是「给一个字符串，返回一个字符串」，不依赖界面和设备。抽到 `core/` 之后直接用 JUnit 跑。现在这类单元测试有 86 项，`CompanySanitizerTest`、`CompanyKeywordTest`、`ConversationBossRowTest` 都在里面，改规则先跑测试，不用连手机。

规则是尽力而为的。平台改版、文案变了，正例和反例就得重新过一遍。至少出了问题能定位到某个函数和某条规则，不用对着一份脏名单发懵。
