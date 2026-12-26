---
title: 把 Claude Code 接到国内模型上
date: 2026-08-06 21:13:00
cover: /img/covers/claude-code-domestic-models.jpg
categories:
  - AI 测试
tags:
  - Claude Code
  - 环境搭建
  - 模型接入
---

最近在试 Claude Code。它和补全代码的工具不太一样：在项目目录里运行后，能自己读文件、改文件、执行命令，给个目标就能往下做。先把它在这台机器上跑通。

装它要 Node 18 以上，装完看版本：

```bash
node --version
npm install -g @anthropic-ai/claude-code
claude --version
```

第一次运行会弹登录引导。用国内模型的 Anthropic 兼容接口时，可以不绑 Anthropic 账号：在用户目录的 `.claude.json` 顶层加上 `"hasCompletedOnboarding": true` 就能跳过。这个文件没有的话，先跑一次 `claude` 让它生成，或者自己建一个。

## 模型配置

所有项目都生效的配置在 `~/.claude/settings.json`；只给一个项目用，就放在项目里的 `.claude/settings.json`。核心是三个环境变量：

```json
{
  "env": {
    "ANTHROPIC_BASE_URL": "https://api.example.com/anthropic",
    "ANTHROPIC_AUTH_TOKEN": "YOUR_API_KEY",
    "ANTHROPIC_MODEL": "your-model"
  }
}
```

我试过 Kimi 和 DeepSeek 的 Anthropic 兼容接口，换的就是地址、密钥和模型名。OPUS、SONNET、HAIKU 那几个槽位可以分别指定模型，全填同一个也能跑；子代理单独用 `CLAUDE_CODE_SUBAGENT_MODEL`。其他变量照服务商的文档来，别自己猜。

同一个文件里还能加权限白名单：

```json
{
  "permissions": {
    "allow": [
      "Bash(npm run lint)",
      "Read(~/projects/**)"
    ]
  }
}
```

把常用命令放进去，能少点几次确认。密钥放本机配置或环境变量，别写进仓库。

## 跑起来

在项目目录里执行 `claude`，让它先读个文件、说下项目结构，能正常返回就说明接上了。用 PowerShell 临时设的环境变量只对当前窗口有效，想长期用就写进 `settings.json`。
