---
title: 接口自动化之外，写了几个安全检查脚本
date: 2025-02-14 20:52:00
cover: /img/covers/design-api-security-scripts.jpg
categories:
  - 安全测试
tags:
  - 安全测试
  - Python
  - 未授权访问
  - TLS
---

design-api-auto 本来是一个设计平台的接口自动化项目，unittest + requests。2025 年 2 月，我在仓库里加了 `security/`，放了几支跟业务用例不太一样的小脚本。跑之前得确认目标环境能测，地址、Cookie、token 在仓库里都换成了占位符。

## 未授权访问

`unauthorized_access_checker.py` 查四类服务：Kafka、ZooKeeper、Docker Engine API、Redis。思路都是不登录直接连，看服务回不回。

Kafka 用 `KafkaConsumer` 去调 `topics()`，能拿到 topic 列表就说明没拦住；连不上会抛 `NoBrokersAvailable`。ZooKeeper 开 socket 发 `stat\r\n`，回包里带 `Zookeeper version` 才算命中。Docker 是请求 `/version`，状态码 200 就记下来；Redis 也是发命令看回应。结果打印成 `[!]` 和 `[-]`，方便扫一眼。

## TLS 版本

`ssl_version_check.py` 用三个 SSLContext 分别连 TLS 1.0、1.1、1.2，握手成功就打印支持的版本。自签证书的环境里得先把 `check_hostname` 关掉、把 `verify_mode` 设为 `CERT_NONE`，不然会卡在证书校验上。这个结果只是看服务端接不接受老版本，不能直接当成漏洞结论。

## CSRF 和 XSS

`csrf_security_check.py` 拿一个业务请求试：带原来的 Cookie 和 access-token，不加 CSRF token 去 POST 一个查询接口，看服务端放不放行。这里要看接口本身的预期，一个 200 说明不了全部。

`xss_validation_script.py` 起了一个 Flask 服务接 `POST /receive-cookie`。测试页里放一段会执行并回传的脚本，服务端日志里出现记录，就说明页面把这个输入当脚本执行了。只在自建的测试页上试过。

目录里还有端口扫描、登录 token 爆破和配合 Burp 的脚本。端口扫描是多线程的 socket connect，登录脚本先取页面里的 token 再试密码，结果写进 CSV。这些更适合放在授权的靶场里跑，别对着随手找到的地址扫。

脚本筛出来的只是线索。未授权访问看到 200 可能是网关的默认页，端口开着也不代表有洞；TLS 支持老版本也可能是中间的代理。剩下的得对着服务一项项确认。
