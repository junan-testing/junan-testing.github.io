---
title: 安全测试笔记：SQL
date: 2024-09-26 22:16:00
cover: /img/covers/security-test-notes.jpg
categories:
  - 安全测试
tags:
  - 安全测试
  - MySQL
  - SQL
---

这个仓库没有公开，是 2024 年学安全测试时整理的 SQL 笔记。`MySQL_NOTES` 里有 26 个文件，从建库建表到多表查询、事务、视图、存储过程。

## 从建表到查询

按编号记：创建数据库和表结构、增删改查、约束，`where`、函数、`group by` 和 `having`，再到多表查询。

多表这部分写得细：交叉连接、自然连接、内连接、外连接、三表查询、自连接，还有老的 92 语法。比如三表查询，拿员工、部门、薪资等级三张表拼在一起：

```sql
select e.ename,e.sal,e.empno,e.deptno,d.dname,s.*
from EMP e
right outer join DEPT d
on e.deptno=d.DEPTNO
inner join SALGRADE s
on e.sale between s.losal and s.hisal
```

子查询分了单行、多行和相关子查询三个文件。事务、视图、存储过程放在最后。事务那节用转账举例：两条 update 要放在一个事务里，中途出错不能只扣钱不加钱。

## 和测试的关系

学这些主要是为了能看懂接口背后的查询。做接口测试要校验数据库里的结果，安全测试里的 SQL 注入也得先看得懂 SQL 才能验证。`EXPLAIN` 看执行计划、索引和慢查询的内容，在性能那部分也会用到。

笔记里的库表都是练习用的，仓库里没有真实数据库地址和密码。
