---
title: IHRM 接口框架：登录、增删改查和反复清数据
date: 2022-11-10 22:40:00
categories:
  - 接口测试
tags:
  - unittest
  - requests
  - IHRM
  - 接口自动化
---

[仓库](https://gitee.com/lyh53/ihrm-api-test-framework) 里是最早那套接口自动化练习，Python + unittest + requests，没有 pytest，也没有 Allure。目录分三层：`api/` 放接口封装，`common/` 放鉴权和工具，`scripts/` 放用例。

## 先把登录和请求头解决

IHRM 的业务接口都要带 token。登录单独封了一个类：

```python
class IhrmLoginApi(object):
    @classmethod
    def login(cls, json_data):
        url = "http://ihrm-java.itheima.net/api/sys/login"
        header = {"Content-Type": "application/json"}
        resp = requests.post(url=url, headers=header, json=json_data)
        return resp
```

每个用例类开始前调一次 `get_header()`，登录、取 `data` 里的 token，拼成 `Bearer xxx`，后面的增删改查都拿这个 header。

看代码会发现两处登录地址写得不一样：接口封装里是 `ihrm-java.itheima.net`，`get_header.py` 里是 `ihrm-test.itheima.net`。当时只顾着让用例跑通，没在意。地址应该收到配置里，不然换环境就得满仓库找字符串。

## 用例里的数据自己造、自己删

员工相关的用例固定用一个手机号，`setUp` 和 `tearDown` 各删一次：

```python
def setUp(self) -> None:
    delete_sql = f"delete from bs_user where mobile = '{TEL}'"
    DBUtil.uid_db(delete_sql)

def tearDown(self) -> None:
    delete_sql = f"delete from bs_user where mobile = '{TEL}'"
    DBUtil.uid_db(delete_sql)
```

查询用例反过来，`setUp` 里用 SQL 插一条固定 id 的记录，测完再删。这样重复跑不会因为数据残留失败；串行跑没问题，同一个库上并发跑会互相影响。

## 断言统一收进一个函数

四条检查：状态码、`success`、`code`，以及 `message` 包含预期文案：

```python
def assert_util(self, resp, status_code, success, code, message):
    self.assertEqual(status_code, resp.status_code)
    self.assertEqual(success, resp.json().get("success"))
    self.assertEqual(code, resp.json().get("code"))
    self.assertIn(message, resp.json().get("message"))
```

`message` 用 `assertIn`，不做全等比较。

数据放在 `data/*.json`，用例用 `parameterized` 展开，登录和新增员工各有一份参数化版本。`run_suite.py` 里实际只挂了登录参数化那个类，员工参数化那行还注释着，属于做到一半没接完。

## 报告

套件入口是 `run_suite.py`，创建 `TestSuite`、加用例类、用 `htmltestreport` 出 HTML，报告写到 `report/ihrm.html`，描述里写着“用于Jenkins项目集成”。日志单独初始化，写到 `log/ihrm.log`。入口里用的是 `unittest.makeSuite`，所以 README 特意标了 Python 3.10。

这套东西解决的问题很有限：能让登录、员工增删改查按顺序跑完，失败时有一份 HTML。暴露的问题也清楚——登录地址和 token 逻辑散着，数据清理靠每个用例自己写，用例多了以后，这些重复代码比断言还长。后面再写接口框架时，环境配置和公共前置是首先要收拢的。
