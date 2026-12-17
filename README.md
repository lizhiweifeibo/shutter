# 统计编程手记 · 发布指南

这是一个面向临床统计程序员的 GitHub Pages 模板。正文、项目和日期都是演示内容，可以按照自己的经历改写。压缩包不包含个人账号、真实研究数据或公司文件。

## 先看效果

完整解压后，双击 `preview/index.html`。可以搜索 SAS、打开文章、用计算器更改访视时间。这个文件夹是打包时的离线快照，改动源码后不会同步更新。离线版由 Pandoc 生成，正式网站使用 Jekyll，代码配色和表格样式可能有少量差别。

## 第一次发布

1. 打开 `site/_config.yml`，修改站名和介绍。若想显示 GitHub 链接，在 `github_username` 后的双引号中填用户名。再编辑 `site/about.md`。保留文件开头和末尾成对的三条短横线，文件保存为 UTF-8。
2. 浏览 `site/_posts/` 和 `site/_data/projects.yml`，确定哪些内容准备公开。所有提交到公开仓库的历史版本都应当视作公开内容。请只使用可以公开的代码、模拟数据，不放真实受试者记录、内部文档、公司程序、密钥或内部系统地址。
3. 登录 GitHub，打开 [创建仓库](https://github.com/new)。选择自己的个人账号。若用户名为 `example`，仓库名填 `example.github.io`。将其设为 **Public**，可勾选添加 README 以便出现上传菜单。若同名仓库已经存在，先检查原网站，避免覆盖。
4. 在仓库首页打开 **Add file → Upload files**。从文件管理器打开本包里的 `site`，全选它里面的文件和文件夹，一起拖入上传区域。提交到 `main`。根目录应直接看到 `index.html`、`_config.yml`、`about.md`、`_posts`、`_layouts`、`_data`、`assets` 和 `tools`。不要上传外层的 `site` 文件夹、整个压缩包或 `preview`。
5. 进入仓库 **Settings → Pages**，在 **Build and deployment** 下将 **Source** 设为 **Deploy from a branch**，选择 **main** 和 **/(root)**，保存。如果默认分支另有名称，选刚才提交文件的分支。
6. 在 **Actions** 中查看 Pages 构建结果。成功后到 **Settings → Pages → Visit site** 检查首页、文章和计算器。第一次发布可能要等约 10 分钟。个人站网址形如 `https://example.github.io/`。

使用免费账户和公开仓库即可采用这条路线。使用默认网址，无需购买域名或租服务器，也无需在本机安装 Git、Ruby 或 Node.js。

## 写一篇文章

打开仓库内的 `_posts`，点击 **Add file → Create new file**。用 `YYYY-MM-DD-英文短名.md` 命名，例如 `2026-12-18-baseline-check.md`。每篇的英文短名保持唯一，日期换成实际发布日期。复制下方内容后修改并提交到发布分支，首页会按日期自动收录。

````markdown
---
layout: post
title: "为什么要单独核对基线记录？"
topic: "SAS · ADaM"
summary: "从一组模拟数据出发，演示如何发现重复的基线标记。"
---

用一句话说明问题，再给出输入数据和预期结果。

## 代码

```sas
/* 在这里放自编的演示程序 */
```

## 复核

写出一个正常例子和一个容易出错的边界情况。
````

正文中可以放 Markdown 表格、R 或 SAS 代码及图片。把图片保存到 `assets` 目录，在文章中写 `![图的简述]({{ '/assets/example.png' | relative_url }})`，文件名改成实际名称。GitHub Pages 不会替你执行文章中的 R 或 SAS 代码。如要在写文章时运行 R 并生成图表，可以先在本机用 Quarto 生成独立 HTML，再把页面链接加入项目列表。

## 加入自己的开源项目

每个工具可以单独建仓库，写明用途、安装步骤、模拟输入、预期输出和适用范围。确认有权发布后，为希望开源的项目选择合适的许可证。网站只负责介绍和跳转。打开 `_data/projects.yml`，在末尾追加一项，把下列文字和链接换成真实内容。

```yaml
- title: "我的项目名"
  type: "R"
  description: "一句话告诉读者它解决的具体问题。"
  url: "https://github.com/你的用户名/项目仓库名"
  action: "查看源码"
```

需要服务器的传统 Shiny 应用可另外托管，在项目列表中放演示链接。这个模板自带的计算器直接在浏览器中运行。

## 维护和排错

- 出现 404 时，先检查 Pages 所选分支和根目录，再确认 `index.html` 没有套在另一层文件夹里。
- 如果页面直接显示模板标记，请检查是否误加了 `.nojekyll`。这个模板需要 Jekyll。检查 **Actions** 中最新一次 Pages 构建的日志，确认 YAML 冒号后有空格、层级用空格缩进，并且 Markdown 文件第一行是 `---`。
- 需要撤下示例时，同时检查相关入口。首页图形链接到 `tools/weighted-mean.html`，该工具链接到 `_posts/2026-12-17-time-weights.md`，两篇技术文章分别引用了计算器和 SAS 示例。彻底移除工具时也要改首页和项目列表中的链接。
- 示例计算器验证了等间隔与不等间隔的算例。示例 SAS 程序会在 WORK 库创建演示表，请在干净的测试会话中使用。本包未在 SAS、R 或正式的 GitHub Pages 构建环境中执行。

## 官方参考

- [GitHub Pages 快速开始](https://docs.github.com/en/pages/quickstart)
- [选择发布分支和目录](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [上传文件和文件夹](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository)
- [Jekyll 博客文章](https://jekyllrb.com/docs/posts/) 和 [数据文件](https://jekyllrb.com/docs/datafiles/)
- [GitHub 项目许可证](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository)
- [Quarto 与 R](https://quarto.org/docs/computations/r.html) 和 [Quarto 的 GitHub Pages 发布说明](https://quarto.org/docs/publishing/github-pages.html)
