---
title: 第一版接口自动化，先用 Excel 把用例跑起来
date: 2025-11-18 23:14:00
cover: /img/covers/excel-api-first-version.jpg
categories:
  - 接口测试
tags:
  - kdt-excel-pytest
  - pytest
  - Excel
---

11 月中旬动手写这个接口自动化框架，[仓库](https://gitee.com/junan-testing/kdt-excel-pytest) 第一版只干一件事：让接口用例从 Excel 里跑起来。

用例是组里几个人一起写的，表格大家都会。接口多，回归全靠手点不现实；让所有人都直接写 Python 又没那个工夫。Excel 一行一条，谁都能往里加。

## 把表读成字典

第一行中文，第二行字段名，第三行开始填数据。pytest 收集时把 sheet 读成列表，一行一个字典，再参数化一条条跑：

```python
class TestRunner:
    data = read_excel()

    @pytest.mark.parametrize("case", data)
    def test_case(self, case):
        request_data = analyse_case(case)
        res = send_http_request(**request_data)
        http_assert(case, res)
```

请求字段大概有 `method / path / headers / params / data / json / files`，拆出来交给 requests。headers 和请求体在表里写成 Python 字典字符串，读出来再转。

断言也简单：`check` 填 JSONPath，`expected` 填期望值；`check` 空着，就拿 expected 在整段响应里找。跑通第一轮够用，一条用例要校验多个字段就不行了。

## 环境和报告

地址、数据库连接放在 `config/environment.ini`，跑的时候传 `test`、`sting`、`prod` 切。`run.py` 调 pytest 生成 Allure 结果，再生成 HTML 报告。

跑起来之后，问题也很明显：`eval` 解析表格字符串，格式错了只丢一句 SyntaxError；用例之间传不了变量，登录拿到的 token 只能手填；单字段断言写复杂场景费劲。

先让链路通，这几件事排在后面改。
