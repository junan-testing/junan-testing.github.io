---
title: 在测试环境验了 Redis 和 RabbitMQ
date: 2026-02-24 22:41:00
cover: /img/covers/middleware-redis-rabbitmq.jpg
categories:
  - 中间件
tags:
  - Redis
  - RabbitMQ
  - 中间件
---

接口返回 200 只说明服务端把请求收下了。缓存有没有更新、消息有没有被消费、数据库有没有变化，得另外看。

Redis 先看数据结构对不对。String 用 `get`，Hash 用 `hgetall`，List、Set、ZSet 各有读取命令，拿错命令结果就不对。常用几条：

```text
keys project:*
ttl project:1001
get project:1001
hgetall project:1002
```

验证缓存更新的顺序：调查询接口让数据进缓存，走更新接口，把 Redis 里的值和数据库对一下，最后看过期时间。只对接口返回，缓存没更新、过期设太长都发现不了。Python 侧我在 [kdt-excel-pytest](https://gitee.com/junan-testing/kdt-excel-pytest) 里封装了 RedisManager，`get_string` 返回 bytes，比较前要 decode；测试 key 加 `verify:` 前缀，用完删掉。

RabbitMQ 先确认模式：简单、工作队列、发布/订阅、路由、主题五种，交换机和队列绑没绑、routing key 对不对，再发消息。工作队列里队列声明 `durable=True`，消息 `delivery_mode=2` 持久化，消费端处理完手动 `basic_ack`，`prefetch_count=1` 让一个消费者一次只拿一条。服务重启后消息还在不在、处理失败是重新入队还是丢了、有没有重复或丢失，都要实际验。管理页面能看队列消息数、消费者数量和连接状态，跑完对照着看。

验证顺序我一般是：接口返回 → Redis 的 key 和过期时间 → 队列消息和消费者 → 数据库 → 应用日志。缓存和队列夹在数据和最终结果之间，中间没对上，只看接口看不出来。
