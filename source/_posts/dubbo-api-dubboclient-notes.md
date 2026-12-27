---
title: 第一次调 Dubbo，返回的是一串字符串
date: 2022-11-17 21:48:00
cover: /img/covers/dubbo-api-dubboclient-notes.jpg
categories:
  - 接口测试
tags:
  - Dubbo
  - dubboclient
  - RPC
---

[仓库](https://gitee.com/lyh53/dubbo-api-test) 是 2022 年 11 月学 Dubbo 接口测试留下的练习，Python 加 `dubboclient`。之前测的都是 HTTP 接口，有 URL、有请求方法；换成 Dubbo，连请求怎么发都得重新学。

## 服务名、方法名、参数

最直接的写法是建一个客户端，然后 invoke：

```python
from dubboclient import DubboClient

client = DubboClient("YOUR_DUBBO_HOST", 6502)
res = client.invoke("MemberService", "findByTelephone", "13000000000")
print(res)
```

没有路径。端口是 6502，传的是服务名、方法名和参数。打印出来是一串字符串，不是字典。

## 包了一层服务类

后来按 HTTP 接口封装的习惯，又包了一层：

```python
class MemberService(BaseServer):
    def __init__(self):
        super().__init__()
        self.server_name = "MemberService"

    def find_by_telephone(self, tel):
        resp = self.dubbo_client.invoke(self.server_name, "findByTelephone", tel)
        if resp == "null":
            return None
        else:
            return json.loads(resp)
```

`BaseServer` 只做一件事，存 `DubboClient` 实例。`MemberService` 里除了按手机号查会员，还有按月统计和新增会员。返回结果都要 `json.loads`，这一步漏了，后面取字段就成了字符串下标，报错也不直观。

## 参数是对象

查会员传字符串就行。改预约数量的示例传的是字典，多一个 `class` 字段：

```python
data = {"orderDate": "2022-11-13 16:33:13", "number": 110,
        "class": "com.itheima.pojo.OrderSetting"}
res = client.invoke("OrderSettingService", "editNumberByDate", data)
```

注释里写着，用自定义包名调的时候参数必须传字典，并带上类名。新增会员也是这么处理的：

```python
info["class"] = "com.itheima.pojo.Member"
```

## 两处不一致

`find_by_telephone` 判空用的是 `resp == "null"`，`add` 里是 `resp == "Null"`。大小写不一样，哪个对当时没深究。这种判断放在基类里统一处理更省事，换成别的服务也不用再多写一个分支。

仓库里还有当时的接口文档、笔记 PDF 和一份接口用例 Excel。用例是后来补的，代码里只有几个调用示例和封装，没接成完整的自动化套件。

Dubbo 用例和 HTTP 用例的步骤其实一样：准备数据、调接口、断言。差别在入口——HTTP 有 URL 和请求方法，Dubbo 要记服务名、方法名和参数类型，返回还得自己转。这些弄清以后，剩下的就是补用例。
