---
title: 本地起了一套 Redis 和 RabbitMQ，把缓存和队列验了一遍
date: 2026-02-24 22:41:00
cover: /img/covers/middleware-redis-rabbitmq.jpg
categories:
  - 中间件
tags:
  - Redis
  - RabbitMQ
  - Docker Compose
---

慧设计平台的接口背后接着 Redis 缓存和 RabbitMQ 队列。接口返回 200，只说明服务端把请求收下了；缓存有没有清、消息有没有被消费、数据有没有落库，得另外看。做专项验证时，好几次都是接口看着正常，问题藏在后面。

## 本地起一套环境

验证某个行为，我会先在本地用 Docker Compose 起 Redis 和 RabbitMQ，不碰测试环境的配置。测试环境里的实例由运维维护，出问题先看日志，要改配置得通过运维。

```yaml
services:
  redis:
    image: redis:7
    ports:
      - "6379:6379"
  rabbitmq:
    image: rabbitmq:3-management
    ports:
      - "5672:5672"
      - "15672:15672"
```

镜像版本尽量跟测试环境一致。起完先看状态和日志，`docker compose ps`、`docker compose logs -f redis rabbitmq`，确认不是端口占用或密码没配。管理页面在 15672，队列和消息数看这里最直接。

## Redis：看 key、类型和过期时间

缓存验证不能只看 `GET` 有没有值，类型和 TTL 也要对一遍：

```bash
redis-cli --scan --pattern 'project:*' | head
redis-cli TYPE project:1001
redis-cli TTL project:1001
redis-cli GET project:1001
```

同一个 key 有时是 hash 不是 string，直接 `GET` 会报错。TTL 是 -1 表示没设过期，-2 表示 key 不存在。很多缓存问题就出在更新接口漏了删 key，或者过期时间设得太长，读到的还是旧值。

验证顺序一般是：先调一次查询让缓存命中，再走更新接口，然后同时看缓存和数据库，最后等 TTL 到期再看一次。项目里 [kdt-excel-pytest](https://gitee.com/lyh53/kdt-excel-pytest) 的 `redis_utils.py` 用连接池封了一层，写验证脚本方便：

```python
from utils.redis_utils import RedisManager

r = RedisManager(host="127.0.0.1", db=0, max_connections=10)
r.set_string("verify:project:1001", "1")
print(r.get_string("verify:project:1001"))
```

`get_string` 返回的是 bytes，比较前记得 decode。验证用的 key 统一带 `verify:` 前缀，用完删掉。扫 key 用 `SCAN`，别在共享实例上 `KEYS *`。

## RabbitMQ：消息到没到、消费完没完

发消息前先确认交换机和 routing key 的绑定，别只看发送接口没报错：

```python
channel.exchange_declare(exchange="direct_logs", exchange_type="direct")
channel.basic_publish(exchange="direct_logs", routing_key="info", body="test message")
```

发完看队列。管理页面能看 Ready 和 Unacknowledged 的数量，命令行也一样：

```bash
rabbitmqctl list_queues name messages_ready messages_unacknowledged consumers
```

几个要确认的地方：

- 消费端是手动 ack 还是自动 ack。手动 ack 放在业务处理之后，失败消息还能重新投递；ack 在前、写库在后，处理中途出问题消息就丢了。
- `prefetch_count=1` 表示一次只拿一条，避免一个消费者把所有消息都拉走。这个参数漏配，多消费者也分不匀。
- 队列和消息是否持久化。服务重启后消息还在不在，很容易漏测。
- 死信队列和重试次数。处理失败的消息去哪了，得能查到。

本地跑一个消费者脚本打印 body，再看数据库里对应状态变了没有。接口、队列、数据库三边对上再结束。

## 一套检查顺序

我现在验证这类接口基本按这个顺序走：接口返回 → Redis 里的 key 和 TTL → 队列的 Ready/Unacked 和消息是否被消费 → 数据库里的最终状态 → 应用日志。中间件不一定每次都要全看，但接口报成功就收工，很容易漏掉真正的问题。
