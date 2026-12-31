---
title: 测试技能库
date: 2026-12-31 08:00:00
description: JunAn 自己整理和在用的测试 Skills 应用，按套装收录：测试全流程提效 Skills 等，点开文件夹查看每个 Skill，GitHub 和 Gitee 双仓开源。
---

我自己整理和在用的测试 Skills 应用，按套装收录。每套点开看介绍、安装方法和每个 Skill。

<style>
.skill-card{border:1px solid rgba(128,128,128,.35);border-radius:12px;padding:16px 18px;margin:18px 0}
.skill-card h3{margin:0 0 6px}
.skill-card .meta{opacity:.65;font-size:.9em}
.skill-tree{border:1px solid rgba(128,128,128,.35);border-radius:10px;overflow:hidden;margin:14px 0}
.skill-tree details{border-top:1px solid rgba(128,128,128,.25)}
.skill-tree details:first-child{border-top:none}
.skill-tree summary{cursor:pointer;padding:10px 14px;background:rgba(128,128,128,.08);font-weight:600;list-style:none}
.skill-tree summary::-webkit-details-marker{display:none}
.skill-tree .sub{padding:8px 14px 4px 30px;font-weight:600;opacity:.85}
.skill-tree .item{padding:7px 14px 7px 46px;border-top:1px solid rgba(128,128,128,.15);font-size:.95em}
.skill-tree .desc{opacity:.7;font-size:.9em;margin-top:2px}
.skill-tree .cnt{opacity:.6;font-weight:400;font-size:.85em}
</style>

<div class="skill-card">

### 测试全流程提效 Skills

<span class="meta">79 个 Skill · MIT · GitHub / Gitee 双仓</span>

覆盖需求、用例、接口、接口自动化、UI 自动化、性能、执行与缺陷、知识库。每个 Skill 写清什么时候用、给什么输入、出什么结果，智能体读描述自己匹配，也可以点名让它用哪个。随便用、随便改、商用也行，保留版权声明就行。装之前先看目录挑用得上的，别一股脑全装，装得越多智能体越容易匹配错。

```bash
git clone https://github.com/junan-testing/test-flow-skills.git
cd test-flow-skills
python3 tools/install.py --list
```

- GitHub：[junan-testing/test-flow-skills](https://github.com/junan-testing/test-flow-skills)
- Gitee 镜像：[junan-testing/test-flow-skills](https://gitee.com/junan-testing/test-flow-skills)

点文件夹展开，点 Skill 名字查看它的 `SKILL.md` 全文。

<div class="skill-tree">

<details><summary>📁 01-需求输入与分析 <span class="cnt">9 个</span></summary>
<div class="sub">📁 原型读取</div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/01-%E9%9C%80%E6%B1%82%E8%BE%93%E5%85%A5%E4%B8%8E%E5%88%86%E6%9E%90/read-figma-prototype/SKILL.md" target="_blank" rel="noopener">read-figma-prototype</a><div class="desc">读取 Figma 原型：用户给出 Figma 链接或导出文件，需要把原型转成结构化需求时</div></div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/01-%E9%9C%80%E6%B1%82%E8%BE%93%E5%85%A5%E4%B8%8E%E5%88%86%E6%9E%90/read-lanhu-prototype/SKILL.md" target="_blank" rel="noopener">read-lanhu-prototype</a><div class="desc">读取蓝湖原型：用户给出蓝湖链接或导出图，需要提取原型内容时</div></div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/01-%E9%9C%80%E6%B1%82%E8%BE%93%E5%85%A5%E4%B8%8E%E5%88%86%E6%9E%90/read-axure-prototype/SKILL.md" target="_blank" rel="noopener">read-axure-prototype</a><div class="desc">读取 Axure 原型：用户给出 Axure 原型（HTML 导出或链接），需要转需求文档时</div></div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/01-%E9%9C%80%E6%B1%82%E8%BE%93%E5%85%A5%E4%B8%8E%E5%88%86%E6%9E%90/read-modao-prototype/SKILL.md" target="_blank" rel="noopener">read-modao-prototype</a><div class="desc">读取墨刀原型：用户给出墨刀链接或导出，需要生成需求文档时</div></div>
<div class="sub">📁 文档与代码读取</div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/01-%E9%9C%80%E6%B1%82%E8%BE%93%E5%85%A5%E4%B8%8E%E5%88%86%E6%9E%90/read-feishu-requirement/SKILL.md" target="_blank" rel="noopener">read-feishu-requirement</a><div class="desc">读取飞书需求文档：需求写在飞书文档/多维表格里，需要结构化整理时</div></div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/01-%E9%9C%80%E6%B1%82%E8%BE%93%E5%85%A5%E4%B8%8E%E5%88%86%E6%9E%90/read-office-requirement/SKILL.md" target="_blank" rel="noopener">read-office-requirement</a><div class="desc">读取 PDF/Word/PPT 需求：需求是 PDF、Word 或 PPT 文件，需要提取成结构化需求时</div></div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/01-%E9%9C%80%E6%B1%82%E8%BE%93%E5%85%A5%E4%B8%8E%E5%88%86%E6%9E%90/code-to-requirement-doc/SKILL.md" target="_blank" rel="noopener">code-to-requirement-doc</a><div class="desc">基于项目代码输出需求文档：没有需求文档、只有代码，需要反推功能说明时</div></div>
<div class="sub">📁 需求分析与评审</div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/01-%E9%9C%80%E6%B1%82%E8%BE%93%E5%85%A5%E4%B8%8E%E5%88%86%E6%9E%90/requirement-analysis/SKILL.md" target="_blank" rel="noopener">requirement-analysis</a><div class="desc">需求分析：需求文档已有，需要拆解成功能点、规则与分析表时使用；只评审找问题用 requirement-review-test-view</div></div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/01-%E9%9C%80%E6%B1%82%E8%BE%93%E5%85%A5%E4%B8%8E%E5%88%86%E6%9E%90/requirement-review-test-view/SKILL.md" target="_blank" rel="noopener">requirement-review-test-view</a><div class="desc">需求评审（测试视角）：需求要评审找问题（遗漏、冲突、不可测）时使用；拆解分析用 requirement-analysis</div></div>
</details>
<details><summary>📁 02-用例生成与评审 <span class="cnt">5 个</span></summary>
<div class="sub">📁 测试点与用例生成</div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/02-%E7%94%A8%E4%BE%8B%E7%94%9F%E6%88%90%E4%B8%8E%E8%AF%84%E5%AE%A1/generate-test-points/SKILL.md" target="_blank" rel="noopener">generate-test-points</a><div class="desc">生成测试点：已有需求分析，需要生成测试点清单时</div></div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/02-%E7%94%A8%E4%BE%8B%E7%94%9F%E6%88%90%E4%B8%8E%E8%AF%84%E5%AE%A1/generate-xmind-cases/SKILL.md" target="_blank" rel="noopener">generate-xmind-cases</a><div class="desc">生成 XMind 用例：需要把测试点输出成 XMind 脑图结构时</div></div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/02-%E7%94%A8%E4%BE%8B%E7%94%9F%E6%88%90%E4%B8%8E%E8%AF%84%E5%AE%A1/generate-excel-cases/SKILL.md" target="_blank" rel="noopener">generate-excel-cases</a><div class="desc">生成 Excel 用例：需要把测试点展开成可执行 Excel 用例时</div></div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/02-%E7%94%A8%E4%BE%8B%E7%94%9F%E6%88%90%E4%B8%8E%E8%AF%84%E5%AE%A1/playwright-doc-to-cases/SKILL.md" target="_blank" rel="noopener">playwright-doc-to-cases</a><div class="desc">基于 Playwright CLI + 需求生成用例：需要结合真实页面探索和需求文档生成 UI 用例时</div></div>
<div class="sub">📁 用例评审</div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/02-%E7%94%A8%E4%BE%8B%E7%94%9F%E6%88%90%E4%B8%8E%E8%AF%84%E5%AE%A1/test-case-review/SKILL.md" target="_blank" rel="noopener">test-case-review</a><div class="desc">测试用例评审：用例写完后，需要评审覆盖与质量时</div></div>
</details>
<details><summary>📁 03-接口测试 <span class="cnt">7 个</span></summary>
<div class="sub">📁 读取与生成接口文档</div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/03-%E6%8E%A5%E5%8F%A3%E6%B5%8B%E8%AF%95/read-swagger-api-doc/SKILL.md" target="_blank" rel="noopener">read-swagger-api-doc</a><div class="desc">读取 Swagger/OpenAPI 接口文档：有 Swagger/OpenAPI 文档，需要转成统一结构化接口文档时</div></div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/03-%E6%8E%A5%E5%8F%A3%E6%B5%8B%E8%AF%95/read-yapi-api-doc/SKILL.md" target="_blank" rel="noopener">read-yapi-api-doc</a><div class="desc">读取 YApi 接口文档：接口文档在 YApi，需要导出并结构化时</div></div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/03-%E6%8E%A5%E5%8F%A3%E6%B5%8B%E8%AF%95/code-to-api-doc/SKILL.md" target="_blank" rel="noopener">code-to-api-doc</a><div class="desc">读取项目代码生成接口文档：单个模块/少量接口，需要细读代码生成接口文档时使用；全仓批量扫描用 scan-source-api-doc</div></div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/03-%E6%8E%A5%E5%8F%A3%E6%B5%8B%E8%AF%95/har-to-api-doc/SKILL.md" target="_blank" rel="noopener">har-to-api-doc</a><div class="desc">基于抓包生成接口文档：只有抓包文件（HAR），需要反推接口文档时</div></div>
<div class="sub">📁 生成接口用例与脚本</div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/03-%E6%8E%A5%E5%8F%A3%E6%B5%8B%E8%AF%95/generate-api-cases-from-doc/SKILL.md" target="_blank" rel="noopener">generate-api-cases-from-doc</a><div class="desc">生成 API 测试用例（接口文档版）：在接口测试阶段，已有结构化接口文档，需要按接口逐个生成用例时</div></div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/03-%E6%8E%A5%E5%8F%A3%E6%B5%8B%E8%AF%95/generate-jmeter-script/SKILL.md" target="_blank" rel="noopener">generate-jmeter-script</a><div class="desc">生成 JMeter 脚本：接口功能串联需要 JMeter 脚本（单线程/小并发验证流程）时使用；正式压测用 perf-jmeter-script</div></div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/03-%E6%8E%A5%E5%8F%A3%E6%B5%8B%E8%AF%95/generate-postman-collection/SKILL.md" target="_blank" rel="noopener">generate-postman-collection</a><div class="desc">生成 Postman 接口用例：需要把接口用例输出成 Postman Collection 时</div></div>
</details>
<details><summary>📁 04-接口自动化 <span class="cnt">6 个</span></summary>
<div class="sub">📁 接口信息与图谱</div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/04-%E6%8E%A5%E5%8F%A3%E8%87%AA%E5%8A%A8%E5%8C%96/scan-source-api-doc/SKILL.md" target="_blank" rel="noopener">scan-source-api-doc</a><div class="desc">源码扫描自动生成接口文档：全仓批量扫描源码生成接口文档并与旧文档 diff 时使用；单模块细读用 code-to-api-doc</div></div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/04-%E6%8E%A5%E5%8F%A3%E8%87%AA%E5%8A%A8%E5%8C%96/api-graph-build/SKILL.md" target="_blank" rel="noopener">api-graph-build</a><div class="desc">接口依赖知识图谱生成：需要理清接口之间的调用与数据依赖关系时</div></div>
<div class="sub">📁 计划、生成、执行与诊断</div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/04-%E6%8E%A5%E5%8F%A3%E8%87%AA%E5%8A%A8%E5%8C%96/api-test-plan/SKILL.md" target="_blank" rel="noopener">api-test-plan</a><div class="desc">接口测试计划生成：接口自动化开工前，需要生成测试计划时</div></div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/04-%E6%8E%A5%E5%8F%A3%E8%87%AA%E5%8A%A8%E5%8C%96/api-case-to-pytest/SKILL.md" target="_blank" rel="noopener">api-case-to-pytest</a><div class="desc">Pytest 接口自动化代码生成：已有 API 用例表，需要落成可回归的 pytest 脚本时</div></div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/04-%E6%8E%A5%E5%8F%A3%E8%87%AA%E5%8A%A8%E5%8C%96/api-execute-allure-report/SKILL.md" target="_blank" rel="noopener">api-execute-allure-report</a><div class="desc">接口用例执行与 Allure 报告汇总：接口用例需要批量执行并汇总 Allure 报告时</div></div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/04-%E6%8E%A5%E5%8F%A3%E8%87%AA%E5%8A%A8%E5%8C%96/api-failure-analysis/SKILL.md" target="_blank" rel="noopener">api-failure-analysis</a><div class="desc">接口测试失败诊断与脚本修复：接口自动化失败，需要定位是脚本、数据、环境还是产品问题时</div></div>
</details>
<details><summary>📁 05-UI自动化-Web <span class="cnt">15 个</span></summary>
<div class="sub">📁 Web 方案总览</div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/05-UI%E8%87%AA%E5%8A%A8%E5%8C%96-Web/playwright-test-cli/SKILL.md" target="_blank" rel="noopener">playwright-test-cli</a><div class="desc">Playwright Test + CLI 方案：Web UI 自动化选 Playwright Test 框架时</div></div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/05-UI%E8%87%AA%E5%8A%A8%E5%8C%96-Web/playwright-codegen-to-script/SKILL.md" target="_blank" rel="noopener">playwright-codegen-to-script</a><div class="desc">Playwright codegen 方案：需要录制操作再整理成可维护脚本时</div></div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/05-UI%E8%87%AA%E5%8A%A8%E5%8C%96-Web/java-playwright-midscene/SKILL.md" target="_blank" rel="noopener">java-playwright-midscene</a><div class="desc">Java Playwright CLI + Midscene 方案：团队是 Java 栈、Web 自动化想用 Playwright+Midscene 时使用；先验证 Java 侧调用链</div></div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/05-UI%E8%87%AA%E5%8A%A8%E5%8C%96-Web/playwright-cli-midscene-scheme/SKILL.md" target="_blank" rel="noopener">playwright-cli-midscene-scheme</a><div class="desc">Playwright CLI + Midscene 方案：Web UI 自动化选 Playwright CLI 操作 + Midscene 视觉判断组合时</div></div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/05-UI%E8%87%AA%E5%8A%A8%E5%8C%96-Web/playwright-cli-skills-scheme/SKILL.md" target="_blank" rel="noopener">playwright-cli-skills-scheme</a><div class="desc">Playwright CLI + Skills 流水线方案：Web UI 自动化选 Playwright CLI 配合子 Skill 流水线时</div></div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/05-UI%E8%87%AA%E5%8A%A8%E5%8C%96-Web/browser-use-skills-scheme/SKILL.md" target="_blank" rel="noopener">browser-use-skills-scheme</a><div class="desc">Browser-use + Skills 方案：Web 探索/冒烟选 Browser-use 智能体 + Skills 方案时</div></div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/05-UI%E8%87%AA%E5%8A%A8%E5%8C%96-Web/midscene-js-skill-scheme-web/SKILL.md" target="_blank" rel="noopener">midscene-js-skill-scheme-web</a><div class="desc">Midscene.js 方案（Web 端）：Web UI 自动化选 Midscene.js 视觉方案时</div></div>
<div class="sub">📁 Playwright CLI 子 Skill</div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/05-UI%E8%87%AA%E5%8A%A8%E5%8C%96-Web/playwright-cli-docs-to-json/SKILL.md" target="_blank" rel="noopener">playwright-cli-docs-to-json</a><div class="desc">Playwright CLI 文档转 JSON 用例：需要把需求/页面文档转成结构化 JSON 用例供执行器消费时</div></div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/05-UI%E8%87%AA%E5%8A%A8%E5%8C%96-Web/playwright-cli-run-steps/SKILL.md" target="_blank" rel="noopener">playwright-cli-run-steps</a><div class="desc">Playwright CLI 执行步骤：已有 JSON 用例，需要用 Playwright CLI 逐步执行并记录时</div></div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/05-UI%E8%87%AA%E5%8A%A8%E5%8C%96-Web/json-case-to-excel/SKILL.md" target="_blank" rel="noopener">json-case-to-excel</a><div class="desc">JSON 用例转 Excel：JSON 用例需要转回 Excel 供评审/归档时</div></div>
<div class="sub">📁 Browser-use 子 Skill</div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/05-UI%E8%87%AA%E5%8A%A8%E5%8C%96-Web/browser-use/SKILL.md" target="_blank" rel="noopener">browser-use</a><div class="desc">Browser-use 单任务探索：需要智能体直接操作浏览器完成探索任务时</div></div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/05-UI%E8%87%AA%E5%8A%A8%E5%8C%96-Web/browser-use-case-runner/SKILL.md" target="_blank" rel="noopener">browser-use-case-runner</a><div class="desc">Browser-use 按用例执行：已有用例清单，需要 Browser-use 逐条批量执行并记录时使用；单任务探索用 browser-use</div></div>
<div class="sub">📁 Midscene 子 Skill</div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/05-UI%E8%87%AA%E5%8A%A8%E5%8C%96-Web/midscene-req-to-cases/SKILL.md" target="_blank" rel="noopener">midscene-req-to-cases</a><div class="desc">Midscene 需求转用例（Web）：Web 端用 Midscene 方案时，需要从需求生成可执行用例时</div></div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/05-UI%E8%87%AA%E5%8A%A8%E5%8C%96-Web/midscene-run-web-cases/SKILL.md" target="_blank" rel="noopener">midscene-run-web-cases</a><div class="desc">Midscene 执行 Web 用例：已有 Midscene 用例，需要执行并收集结果时</div></div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/05-UI%E8%87%AA%E5%8A%A8%E5%8C%96-Web/midscene-ui-test-report/SKILL.md" target="_blank" rel="noopener">midscene-ui-test-report</a><div class="desc">Midscene Web 测试报告：Midscene 执行完，需要生成可读报告时</div></div>
</details>
<details><summary>📁 06-UI自动化-移动端 <span class="cnt">9 个</span></summary>
<div class="sub">📁 iOS 方案</div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/06-UI%E8%87%AA%E5%8A%A8%E5%8C%96-%E7%A7%BB%E5%8A%A8%E7%AB%AF/appium-ios-scheme/SKILL.md" target="_blank" rel="noopener">appium-ios-scheme</a><div class="desc">Appium 方案（iOS 端）：iOS App UI 自动化选 Appium 方案时</div></div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/06-UI%E8%87%AA%E5%8A%A8%E5%8C%96-%E7%A7%BB%E5%8A%A8%E7%AB%AF/maestro-ios-scheme/SKILL.md" target="_blank" rel="noopener">maestro-ios-scheme</a><div class="desc">Maestro 方案（iOS 端）：iOS 冒烟/回归选 Maestro 方案时使用（子 Skill：maestro-flow-author 编写、maestro-run 执行、maestro-report 报告）</div></div>
<div class="sub">📁 Maestro 子 Skill</div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/06-UI%E8%87%AA%E5%8A%A8%E5%8C%96-%E7%A7%BB%E5%8A%A8%E7%AB%AF/maestro-flow-author/SKILL.md" target="_blank" rel="noopener">maestro-flow-author</a><div class="desc">Maestro 流程编写：需要编写 Maestro YAML 流程时</div></div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/06-UI%E8%87%AA%E5%8A%A8%E5%8C%96-%E7%A7%BB%E5%8A%A8%E7%AB%AF/maestro-run/SKILL.md" target="_blank" rel="noopener">maestro-run</a><div class="desc">Maestro 执行：已有 Maestro 流程，需要执行时</div></div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/06-UI%E8%87%AA%E5%8A%A8%E5%8C%96-%E7%A7%BB%E5%8A%A8%E7%AB%AF/maestro-report/SKILL.md" target="_blank" rel="noopener">maestro-report</a><div class="desc">Maestro 报告：Maestro 执行完，需要生成报告时</div></div>
<div class="sub">📁 Android 方案与子 Skill</div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/06-UI%E8%87%AA%E5%8A%A8%E5%8C%96-%E7%A7%BB%E5%8A%A8%E7%AB%AF/appium-android-scheme/SKILL.md" target="_blank" rel="noopener">appium-android-scheme</a><div class="desc">Appium 方案（Android 端）：Android App UI 自动化选 Appium 方案时</div></div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/06-UI%E8%87%AA%E5%8A%A8%E5%8C%96-%E7%A7%BB%E5%8A%A8%E7%AB%AF/appium-android-capture-generate/SKILL.md" target="_blank" rel="noopener">appium-android-capture-generate</a><div class="desc">Appium Android 抓取生成：需要抓取 Android 页面结构并生成 Appium 用例时</div></div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/06-UI%E8%87%AA%E5%8A%A8%E5%8C%96-%E7%A7%BB%E5%8A%A8%E7%AB%AF/appium-android-run-pytest/SKILL.md" target="_blank" rel="noopener">appium-android-run-pytest</a><div class="desc">Appium Android 执行（pytest）：已有 Android Appium 脚本，需要用 pytest 执行时</div></div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/06-UI%E8%87%AA%E5%8A%A8%E5%8C%96-%E7%A7%BB%E5%8A%A8%E7%AB%AF/appium-android-analyze-report/SKILL.md" target="_blank" rel="noopener">appium-android-analyze-report</a><div class="desc">Appium Android 结果分析：Android 自动化执行完，需要分析结果并生成报告时</div></div>
</details>
<details><summary>📁 06b-UI自动化-其他端 <span class="cnt">9 个</span></summary>
<div class="sub">📁 小程序</div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/06b-UI%E8%87%AA%E5%8A%A8%E5%8C%96-%E5%85%B6%E4%BB%96%E7%AB%AF/miniprogram-automator-scheme/SKILL.md" target="_blank" rel="noopener">miniprogram-automator-scheme</a><div class="desc">Miniprogram-automator 方案（小程序）：微信小程序自动化选 Miniprogram-automator 时</div></div>
<div class="sub">📁 Windows 桌面（Pywinauto）</div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/06b-UI%E8%87%AA%E5%8A%A8%E5%8C%96-%E5%85%B6%E4%BB%96%E7%AB%AF/pywinauto-scheme/SKILL.md" target="_blank" rel="noopener">pywinauto-scheme</a><div class="desc">Pywinauto 方案（Windows 桌面）：Windows 桌面应用自动化选 Pywinauto 时</div></div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/06b-UI%E8%87%AA%E5%8A%A8%E5%8C%96-%E5%85%B6%E4%BB%96%E7%AB%AF/pywinauto-capture-generate/SKILL.md" target="_blank" rel="noopener">pywinauto-capture-generate</a><div class="desc">pywinauto-capture-generate：Windows 桌面应用需要抓取控件树并生成 Pywinauto 用例/脚本时</div></div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/06b-UI%E8%87%AA%E5%8A%A8%E5%8C%96-%E5%85%B6%E4%BB%96%E7%AB%AF/pywinauto-runner/SKILL.md" target="_blank" rel="noopener">pywinauto-runner</a><div class="desc">pywinauto-runner：已有 Pywinauto 脚本，需要在 Windows 桌面批量执行时</div></div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/06b-UI%E8%87%AA%E5%8A%A8%E5%8C%96-%E5%85%B6%E4%BB%96%E7%AB%AF/pywinauto-analyze-report/SKILL.md" target="_blank" rel="noopener">pywinauto-analyze-report</a><div class="desc">pywinauto-analyze-report：Pywinauto 执行完，需要分析失败并生成报告时</div></div>
<div class="sub">📁 桌面视觉（Midscene）</div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/06b-UI%E8%87%AA%E5%8A%A8%E5%8C%96-%E5%85%B6%E4%BB%96%E7%AB%AF/midscene-js-skill-scheme-desktop/SKILL.md" target="_blank" rel="noopener">midscene-js-skill-scheme-desktop</a><div class="desc">Midscene.js 方案（桌面端）：桌面端 UI 自动化选 Midscene.js 视觉方案时</div></div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/06b-UI%E8%87%AA%E5%8A%A8%E5%8C%96-%E5%85%B6%E4%BB%96%E7%AB%AF/midscene-desktop-req-to-cases/SKILL.md" target="_blank" rel="noopener">midscene-desktop-req-to-cases</a><div class="desc">midscene-desktop-req-to-cases：桌面端用 Midscene 方案时，需要从需求生成可执行用例时</div></div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/06b-UI%E8%87%AA%E5%8A%A8%E5%8C%96-%E5%85%B6%E4%BB%96%E7%AB%AF/midscene-run-desktop-cases/SKILL.md" target="_blank" rel="noopener">midscene-run-desktop-cases</a><div class="desc">midscene-run-desktop-cases：已有 Midscene 桌面用例，需要执行并出报告时</div></div>
<div class="sub">📁 鸿蒙</div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/06b-UI%E8%87%AA%E5%8A%A8%E5%8C%96-%E5%85%B6%E4%BB%96%E7%AB%AF/hypium-hdc-scheme/SKILL.md" target="_blank" rel="noopener">hypium-hdc-scheme</a><div class="desc">Hypium + HDC 方案（鸿蒙）：鸿蒙端自动化选 Hypium+HDC 时</div></div>
</details>
<details><summary>📁 07-性能测试 <span class="cnt">7 个</span></summary>
<div class="sub">📁 需求与计划</div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/07-%E6%80%A7%E8%83%BD%E6%B5%8B%E8%AF%95/clarify-perf-requirement/SKILL.md" target="_blank" rel="noopener">clarify-perf-requirement</a><div class="desc">澄清压测需求：压测前需求含糊，需要把指标与场景问清时</div></div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/07-%E6%80%A7%E8%83%BD%E6%B5%8B%E8%AF%95/generate-perf-plan/SKILL.md" target="_blank" rel="noopener">generate-perf-plan</a><div class="desc">生成性能测试计划：已有澄清表，需要写性能测试计划时</div></div>
<div class="sub">📁 数据与环境准备</div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/07-%E6%80%A7%E8%83%BD%E6%B5%8B%E8%AF%95/perf-data-prep/SKILL.md" target="_blank" rel="noopener">perf-data-prep</a><div class="desc">性能测试数据准备：压测需要批量造数据时</div></div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/07-%E6%80%A7%E8%83%BD%E6%B5%8B%E8%AF%95/perf-env-readiness/SKILL.md" target="_blank" rel="noopener">perf-env-readiness</a><div class="desc">压测环境与数据就绪校验：开压前需要检查环境与数据是否就绪时</div></div>
<div class="sub">📁 脚本、执行与分析</div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/07-%E6%80%A7%E8%83%BD%E6%B5%8B%E8%AF%95/perf-jmeter-script/SKILL.md" target="_blank" rel="noopener">perf-jmeter-script</a><div class="desc">生成压测 JMeter 脚本：正式性能压测需要 JMeter 脚本（阶梯加压、参数化、监控）时使用；接口功能串联用 generate-jmeter-script</div></div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/07-%E6%80%A7%E8%83%BD%E6%B5%8B%E8%AF%95/perf-result-analysis/SKILL.md" target="_blank" rel="noopener">perf-result-analysis</a><div class="desc">压测结果分析：压测跑完，需要分析 JTL/报告得出结论时</div></div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/07-%E6%80%A7%E8%83%BD%E6%B5%8B%E8%AF%95/perf-bottleneck-correlation/SKILL.md" target="_blank" rel="noopener">perf-bottleneck-correlation</a><div class="desc">性能指标关联定位瓶颈：需要结合监控定位性能瓶颈时</div></div>
</details>
<details><summary>📁 08-执行回归与缺陷 <span class="cnt">10 个</span></summary>
<div class="sub">📁 代码变更与风险</div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/08-%E6%89%A7%E8%A1%8C%E5%9B%9E%E5%BD%92%E4%B8%8E%E7%BC%BA%E9%99%B7/code-change-regression-list/SKILL.md" target="_blank" rel="noopener">code-change-regression-list</a><div class="desc">识别代码改动生成回归清单：有代码变更（diff/PR），需要生成回归测试清单时</div></div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/08-%E6%89%A7%E8%A1%8C%E5%9B%9E%E5%BD%92%E4%B8%8E%E7%BC%BA%E9%99%B7/code-case-early-bug-check/SKILL.md" target="_blank" rel="noopener">code-case-early-bug-check</a><div class="desc">对比代码与用例提前排查 Bug：提测前想用代码与用例对照提前发现问题时</div></div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/08-%E6%89%A7%E8%A1%8C%E5%9B%9E%E5%BD%92%E4%B8%8E%E7%BC%BA%E9%99%B7/scan-source-dev-risk/SKILL.md" target="_blank" rel="noopener">scan-source-dev-risk</a><div class="desc">扫描源码排查并发风险：需要扫描源码找常见开发风险时</div></div>
<div class="sub">📁 测试数据与文档生成</div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/08-%E6%89%A7%E8%A1%8C%E5%9B%9E%E5%BD%92%E4%B8%8E%E7%BC%BA%E9%99%B7/test-data-generation/SKILL.md" target="_blank" rel="noopener">test-data-generation</a><div class="desc">批量构造测试数据：功能测试需要批量造业务数据（非压测量级）时使用；压测数据用 perf-data-prep</div></div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/08-%E6%89%A7%E8%A1%8C%E5%9B%9E%E5%BD%92%E4%B8%8E%E7%BC%BA%E9%99%B7/code-to-business-flowchart/SKILL.md" target="_blank" rel="noopener">code-to-business-flowchart</a><div class="desc">基于代码库绘制业务流程图：需要把代码里的业务流程画成流程图时</div></div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/08-%E6%89%A7%E8%A1%8C%E5%9B%9E%E5%BD%92%E4%B8%8E%E7%BC%BA%E9%99%B7/playwright-operation-manual/SKILL.md" target="_blank" rel="noopener">playwright-operation-manual</a><div class="desc">网站操作手册编写：需要用 Playwright 探索网站并编写操作手册时</div></div>
<div class="sub">📁 缺陷管理与质量统计</div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/08-%E6%89%A7%E8%A1%8C%E5%9B%9E%E5%BD%92%E4%B8%8E%E7%BC%BA%E9%99%B7/submit-bug-tapd/SKILL.md" target="_blank" rel="noopener">submit-bug-tapd</a><div class="desc">提交 Bug 到 TAPD：缺陷要提交到 TAPD 时</div></div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/08-%E6%89%A7%E8%A1%8C%E5%9B%9E%E5%BD%92%E4%B8%8E%E7%BC%BA%E9%99%B7/submit-bug-zentao/SKILL.md" target="_blank" rel="noopener">submit-bug-zentao</a><div class="desc">提交 Bug 到禅道：缺陷确认后要提交到禅道（建 Bug、填版本与指派）时</div></div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/08-%E6%89%A7%E8%A1%8C%E5%9B%9E%E5%BD%92%E4%B8%8E%E7%BC%BA%E9%99%B7/submit-bug-jira/SKILL.md" target="_blank" rel="noopener">submit-bug-jira</a><div class="desc">提交 Bug 到 Jira：缺陷要提交到 Jira 时</div></div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/08-%E6%89%A7%E8%A1%8C%E5%9B%9E%E5%BD%92%E4%B8%8E%E7%BC%BA%E9%99%B7/bug-statistics-analysis/SKILL.md" target="_blank" rel="noopener">bug-statistics-analysis</a><div class="desc">Bug 统计分析：需要统计分析一批 Bug 时</div></div>
</details>
<details><summary>📁 09-知识库检索 <span class="cnt">2 个</span></summary>
<div class="sub">📁 笔记检索</div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/09-%E7%9F%A5%E8%AF%86%E5%BA%93%E6%A3%80%E7%B4%A2/obsidian-search/SKILL.md" target="_blank" rel="noopener">obsidian-search</a><div class="desc">Obsidian 知识库检索：需要在 Obsidian 笔记库里检索并引用内容时</div></div>
<div class="item">📄 <a href="https://github.com/junan-testing/test-flow-skills/blob/main/09-%E7%9F%A5%E8%AF%86%E5%BA%93%E6%A3%80%E7%B4%A2/notion-search-read/SKILL.md" target="_blank" rel="noopener">notion-search-read</a><div class="desc">Notion 检索与读取：需要在 Notion 里检索页面并整理时</div></div>
</details>
</div>

</div>
