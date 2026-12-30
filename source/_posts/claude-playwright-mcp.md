---
title: 让 Claude Code 自己开浏览器跑用例（学习笔记）
date: 2026-09-16 23:04:00
cover: /img/covers/claude-playwright-mcp.jpg
categories:
  - AI 测试
tags:
  - 学习笔记
  - Claude Code
  - MCP
  - Playwright
---

让 Claude Code 写 Web 自动化脚本，如果它只能读代码、不能自己打开页面，很多细节还是得靠人贴给它。MCP（Model Context Protocol）解决的就是这件事：把浏览器、数据库、Git 这些外部工具包装成它能调用的工具。

## 接 Playwright MCP

项目根目录建一个 `.mcp.json`：

```json
{
  "mcpServers": {
    "playwright": {
      "command": "npx",
      "args": ["@playwright/mcp@latest"]
    }
  }
}
```

装好之后 `claude mcp list` 能看到。Playwright MCP 给 Claude Code 的工具里包括打开页面、点击、输入、截图这些操作，它就能边看页面边写脚本。

## 先把项目规则定下来

技术栈是 Python + Playwright，流程是：自然语言需求或页面探索 → 生成或修复脚本 → Playwright 本地或 CI 运行 → 出测试报告。把这个目标和测试项目里的脚本规范一起写进 `CLAUDE.md`，再让它把骨架搭出来：`requirements.txt`、`pytest.ini`、`conftest.py`、`BasePage`。

然后就可以用自然语言让它做事：

```text
使用 playwright mcp 帮我做以下操作：
1. 打开 WMS 后台，地址是 http://TARGET_HOST/item/itemType
2. 登录：账号 ADMIN_USER，密码 ADMIN_PASSWORD，验证码 2
3. 点击“物料 - 分类管理”，查询列表

把这段操作生成 Playwright 测试用例，遵循项目规范，
生成后自己运行，有问题自己修脚本。
```

它跑完页面，再按项目里的规范写成用例，然后运行一遍、改掉报错。最后让它把所有用例跑一遍、生成 Allure 报告。地址和账号这里要换成测试环境的，别把真实凭据写进提示词。

## 不止浏览器

同样的方式还能接 MySQL MCP 查接口写库后的数据，接 Git MCP 看 diff、切分支，或者接一个 HTTP 接口测试的 MCP。MCP 的配置都是 `command`、`args`、`env` 这几项，具体用哪个 Server 按项目需要装。

## 用下来的感受

它适合做“探索页面 + 写第一版脚本”这一段：自己点一遍，定位和流程都比较接近实际页面。但脚本能不能稳定跑，还是要看等待和定位写得怎样，生成的代码得人看。别让它拿着真实账号和密钥去跑，测试环境、占位凭据就够了。
