# JunAn 的测试手记（软件测试个人博客）

Hexo + Redefine 主题，浅蓝灰背景 + 白色卡片 + 单一蓝色强调。代码托管 Gitee，静态站点通过 GitHub Pages 自动部署。

## 本地预览

```bash
npm install
npx hexo clean
npx hexo generate
npx hexo server        # http://localhost:4000
```

## 写文章

```bash
npx hexo new post "文章标题"
```

写入 `source/_posts/`，支持 Markdown。示例：

```markdown
---
title: 文章标题
date: 2026-12-26 10:00:00
categories:
  - 接口测试
tags:
  - pytest
  - 自动化
---

正文从 h2 开始写，避免与 front-matter 的 title 重复。
```

文章方向建议：接口测试、UI 自动化、性能测试、测试平台、测试工程化。

## 改配置

- 站点信息：`_config.yml`（标题、作者、url、搜索）
- 主题外观：`_config.redefine.yml`（主色 `#0071EC`、导航、首页横幅、目录、评论）
- 自定义样式：`source/css/custom.css`
- 独立页面：`source/about/index.md`、`source/categories/index.md`、`source/tags/index.md`

## 部署（GitHub Pages）

- 仓库：`https://github.com/LYH2235478004/LYH2235478004.github.io`
- 地址：`https://junan-testing.github.io/`
- 推送 `main` 分支会自动触发 `.github/workflows/pages.yml`：Node 22 → `npm ci` → `npx hexo generate` → 上传 `public` → 部署到 GitHub Pages
- Gitee 仓库 `lyh53/blog` 作为源码备份，可以同时推送
- Pages 构建源为 GitHub Actions；若部署失败，到仓库 Settings → Pages 确认 Source 选的是 GitHub Actions

## 注意事项

- 站点信息已按真实情况填写：作者 JunAn（Gitee 昵称 lyh53）、邮箱 liuyuhao_test@163.com
- `url` 已填 GitHub Pages 地址；以后绑定自定义域名时再一起替换
- 头像使用 Gitee 账号 lyh53 的当前头像（`source/images/avatar.png`），想换时替换该文件
- 主题是 npm 安装的 `hexo-theme-redefine@2.9.0`，升级时用 `npm install hexo-theme-redefine@latest`
