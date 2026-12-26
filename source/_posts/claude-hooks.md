---
title: 给 Claude Code 加个钩子，改完代码自动跑测试
date: 2026-09-29 21:38:00
cover: /img/covers/claude-hooks.jpg
categories:
  - AI 测试
tags:
  - Claude Code
  - Hooks
---

让 Claude Code 改自动化脚本时，有两件事常被忘：任务跑完了，测试没跑；测试挂了，人不知道。Hooks 就是在这几个时间点自动执行的命令，把这些动作固定下来。

## 事件有哪些

- `PreToolUse`：工具调用前，可以拦截或改参数；
- `PostToolUse`：工具调用后，做记录或触发下一步；
- `Stop`：一轮任务结束时；
- `Notification`：有系统通知时，可以推消息；
- `UserPromptSubmit`：提交提示词时；
- `SessionStart` / `SessionEnd`：会话开始和结束。

配置在 `~/.claude/settings.json`：

```json
{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          { "type": "command", "command": "~/bin/after_write.sh" }
        ]
      }
    ],
    "Stop": [
      { "hooks": [
          { "type": "command", "command": "~/bin/on_stop.sh" }
        ]
      }
    ],
    "Notification": [
      { "hooks": [
          { "type": "command", "command": "~/bin/notify.sh" }
        ]
      }
    ]
  }
}
```

`matcher` 是工具名的正则，`type` 一般是 `command`，命令从标准输入拿到事件数据的 JSON，也能读 `CLAUDE_PROJECT_DIR` 找到项目目录。还有一个 `async` 字段，看是否需要等命令跑完。

## 我用的几种

- **记日志**：在 `PreToolUse` 上匹配 `Bash`，每次执行命令前把命令记到 `.claude/bash-log.txt`。用一行 Python 读 `sys.stdin` 就行。
- **改完文件跑检查**：`PostToolUse` 匹配 `Edit|Write`，触发轻量检查，比如 lint 或某个单元测试。别在这里挂全量回归，太慢。
- **一轮结束跑测试**：`Stop` 里执行 `pytest`，失败了把结果写清楚，成功就安静退出。
- **通知**：`Notification` 里发飞书消息或桌面提醒，这样人不在终端前也能知道。

几点注意：钩子本身是 shell 命令，先在终端里手动跑通再写进去；给命令设超时；日志别记密钥；不同事件的触发频率差很多，重活放 `Stop`，别放 `PostToolUse`。

加完之后，改完文件就跑检查、一轮结束就跑测试，就不用靠人记着了。
