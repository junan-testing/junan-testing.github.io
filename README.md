# JunAn 的测试手记

个人博客的源码仓库，线上地址 <https://junan-testing.github.io>。写软件测试的东西：接口自动化、UI 自动化、性能测试和测试工具开发，偏记录实际做法和取舍，不写入门科普。

## 现在有什么

Hexo 8 + Async 主题，文章在 `source/_posts/`，目前 2 篇：

- 《Android 自动化定位不是写 XPath：UI探针的多候选与降级策略》
- 《从一次录制闪崩复盘，看测试工具自己的质量门禁》

独立页面：关于（`source/about/`）、分类、标签。站点还带了个星喵网页宠物（`source/js/xingmiao-pet.js`），纯装饰。

插件装得比较多，都在 `package.json` 里：搜索（searchdb）、RSS（feed）、sitemap、字数统计、代码高亮（prism）、admonition、echarts 等。主题是 npm 装的 `hexo-theme-async`，自定义样式和脚本在 `source/css/`、`source/js/`。

## 本地预览

Node 22（和 CI 一致）。

```bash
npm ci
npx hexo clean
npx hexo generate
npx hexo server        # http://localhost:4000
```

也可以用 `package.json` 里的脚本：`npm run build`、`npm run server`、`npm run clean`。

## 写文章

```bash
npx hexo new post "文章标题"
```

生成的文件在 `source/_posts/`，front-matter 写 `title`、`date`、`categories`、`tags`，正文从 h2 开始，避免和标题重复。

## 改配置

- `_config.yml`：站点标题、作者、url、主题（当前 `theme: async`）
- `_config.async.yml`：Async 主题的外观和导航
- `source/css/custom.css`、`source/css/async-custom.css`：自定义样式
- `source/images/avatar.png`：头像，换图替换这个文件

## 部署

推 `main` 分支自动部署：GitHub Actions（`.github/workflows/pages.yml`）跑 Node 22 → `npm ci` → `npx hexo generate` → 发布到 GitHub Pages。也可以在 Actions 页面手动触发（`workflow_dispatch`）。

部署失败先看 Actions 日志；再确认仓库 Settings → Pages 的 Source 选的是 GitHub Actions。

## 已知限制

- 文章还很少（2 篇），分类和标签页内容单薄
- 插件多、依赖重，`npm ci` 装的东西不少，升级 Hexo 或主题时要逐个验插件兼容性
- 没有绑定自定义域名，用的就是 `junan-testing.github.io`

## 许可证

仓库暂未添加 LICENSE 文件。文章内容默认保留所有权利，转载请先联系作者；主题和插件各自遵循其上游许可证。

作者：JunAn，邮箱 liuyuhao_test@163.com，GitHub [@junan-testing](https://github.com/junan-testing)。文章有问题欢迎提 Issue。
