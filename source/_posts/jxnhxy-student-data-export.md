---
title: 把教务系统的数据导成 Excel
date: 2023-12-07 22:14:00
cover: /img/covers/jxnhxy-student-data-export.jpg
categories:
  - 开发记录
tags:
  - Python
  - requests
  - openpyxl
  - 数据同步
---

这个仓库没有公开，是给学院学工系统写的一批数据导出脚本。学生、班级、院系、教师这些信息平时都在系统里，交材料时要按学校发的 Excel 模板重新填一遍。手动导出再复制也不是不行，但字段多、每学期还要重复，索性用脚本做。

## 登录要过 WebVPN

学工系统的数据中台在校园网里，从外面访问先过 WebVPN。脚本用 `requests.Session()` 先 GET 登录页，再 POST 到 `do-login`，账号、密码和 `appId`、`appSecret` 全换成占位符：

```python
session = requests.Session()
session.get("https://webvpn.example.edu.cn/do-login")
session.post("https://webvpn.example.edu.cn/do-login", data={
    "auth_type": "local",
    "username": "YOUR_WEBVPN_USERNAME",
    "password": "YOUR_WEBVPN_PASSWORD",
    "...": "..."
})
```

登录成功后用同一个 session 换 `token`，再调 `getTagOpenData`，传 `token`、`tag`、`size`、`current`。`tag` 是数据标识，行政体系、教师、学生各对应一个；每页数量我直接写了 50000，没做翻页。数据量再大一点，这里就得补循环。

## 编号从另一套接口取

数据中台给的不全，院系、班级、专业的编号还得从管理端接口取。管理端另开一个 session，先 `/api/users/login`，再分别请求院系、班级、专业和学生列表。接口里字段名和模板列名不是一套，中间建了几个字典做转换：

```python
for yx in dept_data:
    deptCode_dict[yx.get("name")] = yx.get("code")
```

写表时拿名称查编号，查不到就写名称本身，不让整张表因为一个空编号停下来。班级、专业也是同样的处理。

## 写进模板

最后用 `openpyxl` 打开学校给的模板，从第 2 行开始逐行写，按当天日期命名输出到 `report/`。院系、专业、班级各写了一个转换函数，能查到编号就转，查不到保留原值，避免因为个别数据对不上把整份导出挂掉。

后续提交里，入学年份、在校在籍状态、政治面貌的取值先后改过几轮；12 月初加了教学单位同步，也换成了现在这套 WebVPN 换 token 的方式。12 月中旬又把班级统计、生日获取、五困生写入几个模块删掉了，脚本只留导出相关的部分。

导出文件里有学生信息，都留在本地，没放进仓库；仓库里的账号和 `appSecret` 也只是占位符。
