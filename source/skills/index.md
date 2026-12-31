---
title: 测试技能库
date: 2026-12-31 08:00:00
description: JunAn 自己整理和在用的测试 Skills：测试全流程提效 Skills，80 个 Skill 覆盖需求到缺陷，GitHub 和 Gitee 双仓开源。
---

我自己整理和在用的测试 Skills。每个 Skill 写清什么时候用、给什么输入、出什么结果，智能体读描述自己匹配，也可以点名让它用哪个。

## 测试全流程提效 Skills

一共 80 个 Skill，覆盖测试全流程。每个 Skill 是一个文件夹一份 `SKILL.md`，里面写了输入、输出、具体步骤、哪些事不能做、做完怎么自查。MIT 许可，随便用、随便改、商用也行，保留版权声明就行。

分类：

- 需求与用例：原型和文档读取、需求分析与评审、用例生成
- 接口测试：抓包生成接口文档、接口用例
- 接口自动化：脚本生成与执行
- UI 自动化：Playwright、Appium、Maestro 等多种方案
- 性能：压测计划、数据准备、脚本执行与分析
- 执行与缺陷：冒烟回归、提 Bug、Bug 复测
- 知识库：沉淀和检索测试知识

装之前先看全目录挑用得上的，别一股脑全装，装得越多智能体越容易匹配错。

```bash
git clone https://github.com/junan-testing/test-flow-skills.git
cd test-flow-skills
python3 tools/install.py --list
```

- GitHub：[junan-testing/test-flow-skills](https://github.com/junan-testing/test-flow-skills)
- Gitee 镜像：[junan-testing/test-flow-skills](https://gitee.com/junan-testing/test-flow-skills)

状态如实说：还没在真实项目里逐个跑过，评审和调试在陆续做。发现问题欢迎开 issue。
