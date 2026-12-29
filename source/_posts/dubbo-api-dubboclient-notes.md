---
title: 第一次调 Dubbo 返回一串字符串
date: 2022-11-17 21:48:00
cover: /img/covers/dubbo-api-dubboclient-notes.jpg
categories:
  - 接口测试
tags:
  - Dubbo
  - dubboclient
  - RPC
---

[仓库](https://gitee.com/junan-testing/dubbo-api-test) 是 2022 年 11 月学 Dubbo 接口测试的练习，Python 加 `dubboclient`。之前测的都是 HTTP，有 URL 有请求方法，换成 Dubbo 连请求怎么发都得重新学。

最直接的写法：建客户端，传服务名、方法名、参数 invoke，端口 6502。没有路径，打印出来是一串字符串，不是字典。

后来按 HTTP 封装的习惯包了一层服务类：`BaseServer` 只存 `DubboClient` 实例，`MemberService` 里有按手机号查会员、按月统计、新增会员，返回都要 `json.loads`，漏了这步后面取字段就成字符串下标，报错也不直观。判空是 `resp == "null"` 返回 None。

参数是对象时传字典，多一个 `class` 字段带上 Java 类名，比如改预约数量传 `com.itheima.pojo.OrderSetting`，新增会员传 `com.itheima.pojo.Member`。注释里写着，自定义包名调用参数必须这么传。

有处不一致当时没深究：`find_by_telephone` 判空用 `"null"`，`add` 里是 `"Null"`，大小写不一样哪个对没确认。这种判断放基类统一处理更省事。

仓库里还有当时的接口文档、笔记 PDF 和一份用例 Excel，代码只有几个调用示例和封装，没接成完整套件。Dubbo 用例和 HTTP 步骤其实一样，准备数据、调接口、断言，差别在入口：要记服务名、方法名、参数类型，返回自己转。弄清这些，剩下的就是补用例。
