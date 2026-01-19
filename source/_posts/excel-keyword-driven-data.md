---
title: 用 Excel 写接口自动化，坑都在数据上
date: 2026-01-19 21:30:00
categories:
  - 接口测试
tags:
  - kdt-excel-pytest
  - pytest
  - 关键字驱动
---

[项目](https://gitee.com/lyh53/kdt-excel-pytest) 是 Excel 关键字驱动的接口自动化，一条用例占一行，pytest 读表后参数化执行。

一开始选表格，是因为组里几个人要一起写用例，有人平时不写 Python。表格他们看得懂，新接口加一行、改改字段就能跑。用到现在回头看，框架代码本身没多少东西，时间大多花在数据上：怎么表达、怎么传、哪儿会出错。

## 表头留两行

第一行是中文，给人看；第二行是字段名，给代码读；第三行开始才是数据。表格里找列不费劲，读出来的 key 也不用经过一次中文到英文的转换。

一行用例读成字典，大概有这些字段：

```text
id / feature / story / title / method / path
headers / params / data / json / files
check / expected
sql_check / sql_expected
jsonExData / sqlExData / reExData
is_true
```

## 变量怎么从上一行传到下一行

一个场景里，登录拿到的 token 要给后面的下单接口用，或者数据库查出来的 id 要拼进下一条请求。我放了一个全局 `all` 字典，用例里写提取，后面的用例用模板引用：

```python
class TestRunner:
    data = read_excel()
    all = {}

    @pytest.mark.parametrize("case", data)
    def test_case(self, case):
        all = self.all
        case = eval(Template(str(case)).render(all))
        ...
```

提取字段写成 `{"token": "access_token"}` 这种形式，JSON、SQL、正则三种来源都支持。用例里引用写成 `{{token}}`，渲染完再转回字典。

这段能跑，但有两处我打算改。最想改的是 `eval`。headers、params、data 这些字段从 Excel 读出来都是字符串，为了省事直接 `eval` 转字典。内网测试环境里没什么人拦，可它能执行任意 Python，表格里要是贴进别的什么，框架也照样跑。重写的话我会换成 `json.loads` 和 `ast.literal_eval`，解析不了就报“第 N 行的某字段格式错误”，比丢一句 SyntaxError 好查。

另一处是先后依赖。场景里的用例靠执行顺序和 `all` 撑着，单独跑其中一条，很容易缺变量。我的处理是重跑时带上整条场景，或者另开一个 sheet 放最小前置链。这个约定得提前和写用例的人讲清楚，不然总会有人遇到 KeyError 再来问。

## Excel 会自己改数据

真的踩过：手机号、订单号这种长数字，Excel 转成科学计数法；`001` 变成 `1`；粘 JSON 的时候引号变成中文引号。请求发出去 400，回头查半天，才发现问题不在接口。

现在数据列统一设成文本格式，模板里给变量加引号。可这靠人自觉。以后如果在框架入口加一道校验，碰到 `1.38E+10` 这种形态直接提示，比事后翻日志省事。

断言分两种。单个字段用 JsonPath 取值比较；多字段就在 `check` 里写一个字典，走 `pytest.assume`，每个字段都执行完再汇总，不会第一个断言挂了后面就不看了。数据库断言也是，`sql_check` 和 `sql_expected` 都填了才执行。

## 还没补齐的部分

我现在还把 Excel 当入口用，读用例、发请求、断言、提取这几步要够稳，坏数据要尽早给出能定位的报错。否则表格看着谁都能改，最后排错还是找写代码的人。

如果写用例的都是测试，Excel 是低门槛的选择。用例规模上来以后，字段校验、模板语法、版本 diff 这些配套得补上，不然后面的维护成本会反超手写 pytest。这个项目也还在改。
