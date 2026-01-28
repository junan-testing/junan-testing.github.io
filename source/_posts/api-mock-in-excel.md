---
title: 给接口自动化加了个 Mock 服务
date: 2026-01-28 20:40:00
categories:
  - 接口测试
tags:
  - Mock
  - Flask
  - pytest
---

联调环境里常有这种情况：被测接口本身没问题，可它调的第三方服务连不上，返回的数据也改不了。短信验证码、支付回调都属于这类。接口用例不能等着别人把环境准备好，所以我在 [kdt-excel-pytest](https://gitee.com/lyh53/kdt-excel-pytest) 里加了 Mock。

服务本身只有几十行：

```python
@app.route('/<path:path>', methods=["GET", "POST", "PUT", "DELETE"])
def mock_api(path):
    key = request.method + f" {path}"
    for k, value in mock_data.items():
        if key == k:
            return jsonify(value.get("response", {})), value.get("status_code", 200)
```

`mock_data.json` 用 `"GET /api/xxx"` 当 key，值是状态码和响应体：

```json
{
  "POST /api/pay/callback": {
    "status_code": 200,
    "response": {"code": 200, "message": "success"}
  }
}
```

不在列表里的路径，Flask 会返回默认的 404。我没包统一的 JSON 错误结构，这里可以补：自动断言时如果 Mock 地址填错，拿到的是 HTML，JsonPath 报出的错会让人往响应格式上想，排查方向就跑偏了。

## 开关放在 Excel 里

`is_mock` 是 Excel 的一个字段，请求解析时按它选地址：

```python
url = os.environ["MOCK_URL"] + case["path"] if case["is_mock"] \
      else os.environ["URL"] + case["path"]
```

为什么不直接在代码里 monkeypatch 请求？因为写用例的人看的是 Excel。要测支付失败的分支，改一下响应数据，把 `is_mock` 置 1，这条用例就能单独跑，不用动框架代码。门槛低，别人才愿意用。

代价是开关散在各行里。场景一长，容易忘了切回来，出现一半真实一半模拟的用例。我现在是在一个模块内统一，或者在用例标题里写明“mock 支付”。不算优雅，比在代码里到处 `if` 好点。

## Mock 数据会过期

这个坑很常见：Mock 数据是按当时的真实响应抄的，接口后来加了字段、改了类型，Mock 还返回老结构，用例照样是绿的。所以 `mock_data.json` 里的响应体我尽量从真实响应复制，字段名不手打；真实接口一变，先更新 Mock，再做后面的断言。测试报告只能证明“框架能处理这个响应”，证明不了线上返回什么，这个边界得说清楚。

还有一条：只 Mock 被测系统外部的依赖。被测接口本身、它写库读库的逻辑还是走真实环境，不然测的只是自己的 JSON 文件。

## Mock 场景也要清数据

Mock 场景一样造数据，跑完也要清。框架在会话结束的钩子里执行两条按前缀删的 SQL：

```sql
delete from base_data_store_center where code like 'test_ck_%';
delete from op_logs where extra like '{"code":"test_ck_%';
```

清理范围只认 `test_ck_` 前缀，不敢写宽。表名和字段改了，这两句也要同步改。

## 要人盯着的地方

Mock 服务不用复杂，能按方法加路径匹配、能配响应就够了。麻烦的是另一头：Mock 数据从哪里来，接口变了谁跟进，怎么让别人一眼看出某条用例是在模拟环境里跑的。这三点处理不好，Mock 反而会让测试结果变得不可信。
