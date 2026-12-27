---
title: 压测时接口超时，问题出在连接池和慢 SQL
date: 2026-05-14 23:09:00
cover: /img/covers/mysql-pool-slow-sql.jpg
categories:
  - 性能测试
tags:
  - 慢SQL
  - 连接池
  - MySQL
  - 性能调优
---

慧设计平台压测时，并发加到一定量后接口开始超时，应用日志里出现了获取数据库连接超时。这个事是跟开发一起查的，我这边负责把现象、监控和数据库状态放到一起看，先把范围缩小。

## 先分清是 SQL 慢还是连接不够

第一反应容易是调大连接池，但我想先确认瓶颈到底在哪。看了两个地方：

一个是监控面板上的数据库连接数。压测时连接数一路升到接近上限，活跃线程明显变多；另一个是 MySQL 的 `SHOW PROCESSLIST`，能看到一批 SELECT 一直停在执行状态，耗时随时间涨。

```sql
SHOW GLOBAL STATUS LIKE 'Threads_connected';
SHOW VARIABLES LIKE 'max_connections';
SHOW FULL PROCESSLIST;
```

`Threads_connected` 接近 `max_connections` 时，新请求就拿不到连接了。但连接被占满的原因是 SQL 执行慢、占着连接不放，所以接下来得看慢查询。

## 慢查询和 EXPLAIN

在测试环境开启了慢查询日志：

```sql
SET GLOBAL slow_query_log = 'ON';
SET GLOBAL long_query_time = 1;
```

从慢日志里找耗时最长、执行次数多的 SQL，对可疑的那条做 `EXPLAIN`。当时看到的是全表扫描，type 是 ALL，rows 很大，Extra 里有 Using filesort。语句大概是按项目 ID 和状态查最近的图纸任务，再按时间排序：

```sql
SELECT id, name, status, created_at
FROM drawing_task
WHERE project_id = 1001 AND status = 'GENERATING'
ORDER BY created_at DESC
LIMIT 20;
```

项目 ID、状态、创建时间三个条件都出现在查询里，但没有合适的索引，每条语句都要扫大量数据再排序。开发评估后加了联合索引，按照查询条件和排序字段的顺序建。改完再看 `EXPLAIN`，走了索引，扫描行数降下来。

## 连接池不是越大越好

慢 SQL 解决后，连接占用时间变短，连接数就下来了。这件事里连接池配置也调过，思路记一下：

- 最大连接数要跟数据库的 `max_connections`、应用实例数一起算，给运维和其他服务留余量。只把池子调大，压力只是从应用挪到了数据库。
- 连接泄漏要查。代码里有没有连接没关、事务没提交、拿着连接去做远程调用，这些都会让池子看起来“不够用”。
- `connectionTimeout`、`maxLifetime`、`leakDetectionThreshold` 这类参数要按实际情况设，别光盯着最大连接数。

我这边只是提了建议，改配置、改索引是开发那边做的，改完我再跑同样的压测场景验证。

## 改完怎么验证

用同样的线程数、持续时间和数据重新压一遍：接口错误率有没有降下来，P95 响应时间回去了没有，数据库连接数是不是稳定在正常范围。只看一次压测结果不够，前后对比着看才能确认问题真的解决了。

连接池和慢 SQL 经常一起出现。看到一个指标不对劲，先顺着数据往下查，别直接改参数，不然很容易调好一个又冒出另一个。
