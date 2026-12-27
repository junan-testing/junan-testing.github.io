---
title: 在测试环境把 Redis 和 RabbitMQ 验了一遍
date: 2026-02-24 22:41:00
cover: /img/covers/middleware-redis-rabbitmq.jpg
categories:
  - 中间件
tags:
  - Redis
  - RabbitMQ
  - 中间件
---

接口返回 200，只说明服务端把请求收下了。缓存有没有更新、消息有没有被消费、数据库里有没有变化，得另外看。Redis 和 RabbitMQ 这块，平时验证主要盯下面这些地方。

## Redis：先看数据结构对不对

Redis 的 value 有 String、List、Set、ZSet、Hash 几种，同一个业务数据用哪种结构，对应的测试点不一样。页面上的缓存有没有更新，背后要看具体命令：

```text
keys project:*
ttl project:1001
get project:1001
hgetall project:1002
```

`keys` 按前缀找 key，`ttl` 看还剩多久过期；过期时间用 `expire` 或 `setex` 设置。String 用 `get`，Hash 用 `hgetall`，List、Set、ZSet 各有自己的读取命令。拿错命令，或者把类型弄混，测出来的结果就不对。

验证缓存更新一般是：先调一次查询接口，让数据进缓存；再走更新接口；然后把 Redis 里的值和数据库里的值对一下；最后看过期时间对不对。只对接口返回、不核对缓存，缓存没更新或者过期时间设长了都发现不了。

Python 这边用 redis 库连上去，封装成类用起来方便。我在 [kdt-excel-pytest](https://gitee.com/lyh53/kdt-excel-pytest) 里写过一层 RedisManager：

```python
from utils.redis_utils import RedisManager

r = RedisManager(host="127.0.0.1", db=0, max_connections=10)
r.set_string("verify:project:1001", "1")
print(r.get_string("verify:project:1001"))
```

`get_string` 返回的是 bytes，比较前要 decode。测试用的 key 加个 `verify:` 前缀，用完删掉，别影响其他数据。

## RabbitMQ：消息有没有被消费

RabbitMQ 常见的有五种消息模式：简单模式、工作队列、发布/订阅、路由模式和主题模式。测试时先确认用的哪种模式，交换机和队列有没有绑定、routing key 对不对，再去发消息。

以工作队列为例，生产者发一条持久化消息：

```python
channel.queue_declare(queue="work", durable=True)
channel.basic_publish(
    exchange="",
    routing_key="work",
    body="test message",
    properties=pika.BasicProperties(delivery_mode=2),
)
```

消费端手动确认：

```python
def call_back(ch, method, properties, body):
    print(body.decode("utf-8"), flush=True)
    ch.basic_ack(delivery_tag=method.delivery_tag)

channel.basic_qos(prefetch_count=1)
channel.basic_consume(queue="work", on_message_callback=call_back)
```

几个要确认的地方：

- 队列和消息是否持久化。服务重启后消息还在不在，是在这个开关上看的。
- 自动确认还是手动确认。手动确认放在消息处理完之后；消费端处理失败时，消息还能重新投递。
- `prefetch_count=1` 表示一个消费者一次只拿一条消息，避免一个消费者把消息全拉走。
- 消费端处理失败的时候，消息是重新入队还是丢了；模拟断网、重启时，要看看有没有重复或丢失。

管理页面能看到队列里的消息数、消费者数量，以及连接和通道的状态，跑完一轮对照着看比较直观。

## 验证顺序

接口返回 → Redis 里的 key 和过期时间 → 队列里的消息和消费者 → 数据库 → 应用日志。

接口成功只是一层。缓存和队列在数据和最终结果之间，中间这一环没对上，只看接口是看不出来的。
