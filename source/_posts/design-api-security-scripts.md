---
title: 接口自动化之外，写了几个安全检查脚本
date: 2025-02-14 20:52:00
cover: /img/covers/design-api-security-scripts.jpg
categories:
  - 安全测试
tags:
  - 安全测试
  - Python
  - XSS
  - CSRF
---

我在仓库里加了 `security/`，放了几支跟业务用例不太一样的小脚本。跑之前得确认目标环境能测，地址、Cookie、token 在仓库里都换成了占位符。

## CSRF 检查

`csrf_security_check.py` 拿一个查询接口试：带原来的 Cookie 和 access-token，不加 CSRF token 去 POST，看服务端放不放行。这里要结合接口本身的预期看，返回 200 不一定就是问题；如果业务上应该校验 CSRF 而没校验，才记下来。

要对比的话，带上页面里的 CSRF token 再发一次，看两次响应有什么区别。

## XSS 验证

`xss_validation_script.py` 起了一个 Flask 服务接 `/receive-cookie`：

```python
@app.route('/receive-cookie', methods=['POST'])
def receive_cookie():
    cookie = request.form.get('cookie')
    print(f"Received cookie: {cookie}")
    return "Cookie received", 200
```

测试页里找能输入文本的地方填一段脚本，看它会不会被执行、会不会把内容发到这个服务。服务日志里出现记录，就说明页面把这个输入当脚本执行了。只在自己搭的测试页和可测环境上试。

## 判断

脚本跑出来的结果只是线索。CSRF 少一个 token 还得结合接口设计判断；XSS 要看输出位置有没有做转义。测完把请求、响应和日志留一份，方便后面复测。
