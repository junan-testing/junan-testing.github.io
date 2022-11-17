---
title: 第一次直接调 Dubbo，返回值还得自己转
date: 2022-11-17 22:20:00
categories:
  - 接口测试
tags:
  - Dubbo
  - dubboclient
  - RPC
---

[仓库](https://gitee.com/lyh53/dubbo-api-test) 是 2022 年 11 月学 Dubbo 接口测试时留下的练习，Python 加 `dubboclient`。之前测的都是 HTTP 接口，有 URL、有请求方法，换成 Dubbo 之后连怎么发请求都得重新学。

## 调用的起点是服务名和方法名

最直接的写法是创建一个客户端，然后 invoke：

```python
from dubboclient import DubboClient

client = DubboClient("YOUR_DUBBO_HOST", 6502)
res = client.invoke("MemberService", "findByTelephone", "13000000000")
print(res)
```

没有路径，端口用 6502，传的是服务名、方法名和参数。打印看看，返回的是一串字符串，不是字典。

## 包一层服务类

后面按 HTTP 接口封装的习惯，又封了一层：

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

`BaseServer` 里只做一件事，保存 `DubboClient` 实例。`MemberService` 里除了按手机号查会员，还有按月统计数量和新增会员。返回结果都要 `json.loads`，这一步很容易忘，忘了后面取字段就是字符串下标，报错还不直观。

## 参数是对象的时候

查会员传个字符串就行。改预约数量那条示例传的是字典，多了一个 `class` 字段：

```python
data = {"orderDate": "2022-11-13 16:33:13", "number": 110,
        "class": "com.itheima.pojo.OrderSetting"}
res = client.invoke("OrderSettingService", "editNumberByDate", data)
```

注释里写着，用自定义包名调的时候，参数必须传字典，并带上类名。新增会员的方法也是这么处理的：

```python
info["class"] = "com.itheima.pojo.Member"
```

代码里的注释写着，自定义包名调用时，传入参数必须是字典形式。

## 两处不一致

`find_by_telephone` 判空写的是 `resp == "null"`，`add` 方法里写的是 `resp == "Null"`。大小写不一样，到底哪种是对的，当时没深究。这种空值判断收在基类里统一处理更省事，不然换一个服务就要多写一个分支。

仓库里还放着当时的接口文档、笔记 PDF 和一份接口用例 Excel。用例是后来补的，代码里只有几个调用示例和封装，没有接成完整的自动化套件。

Dubbo 接口的用例和 HTTP 用例在步骤上其实一样，都是准备数据、调接口、断言结果。差别在入口：HTTP 有 URL 和请求方法，Dubbo 要记住服务名、方法名和参数类型，返回还要自己序列化。这些都弄清之后，剩下的就是补用例。
