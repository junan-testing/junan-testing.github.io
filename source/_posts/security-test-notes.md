---
title: 学安全测试，先把 SQL 和 PHP 过了一遍
date: 2024-09-26 22:16:00
cover: /img/covers/security-test-notes.jpg
categories:
  - 安全测试
tags:
  - 安全测试
  - MySQL
  - PHP
---

这个仓库没有公开，是 2024 年学安全测试时整理的笔记。里面不算什么完整的测试框架，主要是 `MySQL_NOTES` 里的 26 个 SQL 文件、十来个 PHP 基础练习、一个表单校验的例子，还有一份 phpMyAdmin 4.8.5 的源码用来本地翻看。

## 先补 SQL

光会发请求不够用。注入的输入最后落到查询语句里，得先看得懂一条查询在做什么。笔记是从建库建表、完整性约束开始，接着是增删改查、`where`、函数、`group by` 和 `having`，再往后是多表查询。

多表查询这块写得比较细：交叉连接、自然连接、内连接、外连接、三表查询、自连接都各有一份，还有老的 92 语法。比如三表查询里，拿员工、部门、薪资等级三张表拼在一起：

```sql
select e.ename,e.sal,e.empno,e.deptno,d.dname,s.*
from EMP e
right outer join DEPT d
on e.deptno=d.DEPTNO
inner join SALGRADE s
on e.sale between s.losal and s.hisal
```

子查询分了单行、多行和相关子查询三个文件。事务、视图、存储过程放在最后，事务那节用转账举例：两条 update 要放在一个事务里，中途出错不能只扣钱不加钱。

## 再看 PHP 和表单校验

PHP 是从基本语法、变量作用域、数据类型一路写到流程控制和超全局变量，最后 `php13` 用 mysqli 连数据库，做了增删改查。`validata/` 里的表单校验用 `empty()` 判断必填，再用正则看邮箱和手机号，校验不通过就把提示放进 `$error` 数组返回。

写这页的时候才注意到，这些校验都在服务端跑了一遍。前端提示只能让正常用户少填错，不能当成安全边界。phpMyAdmin 的源码留着当资料，只在本机翻，没有改。

后来的提交多是补笔记和修一些小错，最后两次是补分号、合并分支。库里没有真实数据库地址和密码，示例用的都是占位符。
