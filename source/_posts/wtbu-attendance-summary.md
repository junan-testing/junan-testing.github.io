---
title: 每月考勤汇总，写了个脚本
date: 2024-05-15 22:46:00
cover: /img/covers/wtbu-attendance-summary.jpg
categories:
  - 开发记录
tags:
  - Python
  - openpyxl
  - requests
  - 考勤
---

学校的月度考勤汇总，原来是在学工系统里按日期筛，再把每个辅导员的查寝、值班记录抄进表里。人一多，抄错一个格就得重来。这个脚本从 2023 年一路改到 2024 年 5 月，中间补过新入职老师的楼栋。

## 先把两张表读进来

本地放两份 Excel：`data/辅导员住宿楼栋信息表.xlsx` 和 `data/辅导员住校值班安排表.xlsx`。第一份按行取姓名、学院、带班类别、打卡楼栋，放进 `teacher_dict`；第二份按星期几列值班人员，一个人名用中文顿号分开，拆开存到 `clockIn_dict`。

运行时输入开始和结束日期，格式是 `mmdd`，年份取当前年。脚本把区间里的每一天列出来，再和值班安排、查寝记录逐天对。

## 接口按场景一层层查

登录管理端拿 `currentSemester`，用 `listGroups` 找课程名里带「栋」的查寝场景。每个场景再请求 `listRollcalls`，起止时间拼成 `yyyyMMddHHmmss`；拿到 `rollcallId` 后请求 `listSignins`，返回的 `users` 才是每个辅导员的签到记录。

```python
session = requests.Session()
session.get("https://xg.example.edu.cn/api/users/login")
resp = session.post("https://xg.example.edu.cn/api/users/login", data={
    "username": "YOUR_ADMIN_USERNAME",
    "password": "YOUR_ADMIN_PASSWORD",
})
semester_time = resp.json().get("currentSemester")
```

接口返回的时间是 UTC，带 `T` 和 `Z`，脚本里 `time_handler` 加 8 小时转成北京时间。日期、星期、值班安排三份数据只要有一天错位，汇总里就会多出或少掉一次。

## 输出和那些改过的地方

结果用 `openpyxl` 新建工作簿写到 `report/`，表头设了字体和对齐，列宽也调过。有的类别或每周打卡基数是空的，之前会显示成 None，后来单独处理成空字符串。

改得最多的还是名单。2023 年 9 月新学期，楼栋做了调整，还移除了电商学院的分页排班；11 月又补了新入职教师的楼栋，修了类别、基数两列的 None。有老师宿舍改到了 7 栋，也有打卡地点从 14 栋改到 3 栋，这种变化也各改过一次。

脚本本身不长，麻烦的是三张名单和接口里的人和楼栋得对得上。名单更新迟一天，表里就会有人对不上；所以每次跑之前，先看一眼基础表是不是最新的。
