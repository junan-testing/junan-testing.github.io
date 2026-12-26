---
title: IHRM 接口练习：unittest 加 requests
date: 2022-11-10 21:33:00
cover: /img/covers/ihrm-api-unittest-framework.jpg
categories:
  - 接口测试
tags:
  - unittest
  - requests
  - IHRM
  - 接口自动化
---

这篇记的是一套 IHRM 接口自动化练习，[仓库](https://gitee.com/lyh53/ihrm-api-test-framework) 里放着代码，Python + unittest + requests。三层目录：`api/` 放接口封装，`common/` 放鉴权和工具，`scripts/` 放用例。

## 登录和请求头

IHRM 的业务接口都要带 token，登录单独封了一个类：

```python
class IhrmLoginApi(object):
    @classmethod
    def login(cls, json_data):
        url = "http://ihrm-java.itheima.net/api/sys/login"
        header = {"Content-Type": "application/json"}
        resp = requests.post(url=url, headers=header, json=json_data)
        return resp
```

每个用例类开始前调一次 `get_header()`：登录，取 `data` 里的 token，拼成 `Bearer xxx`。后面的增删改查都用这个 header。

后来看代码才发现，两处登录地址写得不一样：接口封装里是 `ihrm-java.itheima.net`，`get_header.py` 里是 `ihrm-test.itheima.net`。当时只想着让用例跑通，没管这件事。地址应该放到配置里，不然换环境就得满仓库找字符串。

## 数据自己造，自己删

员工用例固定用一个手机号，`setUp` 和 `tearDown` 各删一次：

```python
def setUp(self) -> None:
    delete_sql = f"delete from bs_user where mobile = '{TEL}'"
    DBUtil.uid_db(delete_sql)

def tearDown(self) -> None:
    delete_sql = f"delete from bs_user where mobile = '{TEL}'"
    DBUtil.uid_db(delete_sql)
```

查询用例反过来，`setUp` 用 SQL 插一条固定 id 的记录，测完再删。重复跑不会因为残留数据失败；串行没问题，同一个库上并发跑会互相影响。

## 断言收进一个函数

四条检查：状态码、`success`、`code`，以及 `message` 是否包含预期文案：

```python
def assert_util(self, resp, status_code, success, code, message):
    self.assertEqual(status_code, resp.status_code)
    self.assertEqual(success, resp.json().get("success"))
    self.assertEqual(code, resp.json().get("code"))
    self.assertIn(message, resp.json().get("message"))
```

`message` 用 `assertIn`，不做全等比较。

测试数据放在 `data/*.json`，用例用 `parameterized` 展开。登录和新增员工各有一份参数化版本，但 `run_suite.py` 里只挂了登录那个类，员工参数化那行还注释着，没接完。

## 报告

`run_suite.py` 创建 `TestSuite`、加用例类、用 `htmltestreport` 生成 HTML，报告写到 `report/ihrm.html`，描述里写着“用于Jenkins项目集成”。日志初始化到 `log/ihrm.log`。入口用的是 `unittest.makeSuite`，README 里专门标了 Python 3.10。

这套东西能做的有限：把登录、员工增删改查按顺序跑完，失败时有一份 HTML。问题也明显：登录地址和 token 逻辑散的，数据清理每个用例自己写，用例多了以后重复代码比断言还长。后面再写接口框架，环境配置和公共前置是首先要收拢的。
