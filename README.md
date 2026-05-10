# 个人博客网站

一个使用 Next.js 和 Markdown 构建的简洁、高性能的个人博客网站。

## 🎯 功能特性

- 📝 **Markdown 支持** - 用 Markdown 编写文章，支持 GitHub Flavored Markdown
- ⚡ **高性能** - 静态生成（SSG），极快的加载速度
- 📱 **响应式设计** - 在各种设备上都能完美显示
- 🎨 **现代设计** - 使用 Tailwind CSS 构建的现代界面
- 🚀 **一键部署** - 轻松部署到 Vercel
- 🔍 **SEO 友好** - 自动生成 SEO 元标签
- 📚 **简单易用** - 无需数据库，纯文件存储

## 🛠️ 技术栈

- **框架**: Next.js 14+
- **样式**: Tailwind CSS v4
- **语言**: TypeScript
- **Markdown 处理**: remark + rehype
- **部署**: Vercel

## 📦 安装和运行

### 前置要求

- Node.js 18+ 
- npm 或 yarn

### 本地开发

1. **克隆或下载项目**

```bash
cd juju
```

2. **安装依赖**

```bash
npm install
```

3. **启动开发服务器**

```bash
npm run dev
```

访问 http://localhost:3000 即可看到博客。

### 构建生产版本

```bash
npm run build
npm start
```

## 📝 写文章

### 创建新文章

在 `/posts` 目录中创建一个新的 `.md` 文件。

### 文章格式

每篇文章需要包含 Front Matter 元数据和 Markdown 内容：

```markdown
---
title: "文章标题"
date: "2024-05-10"
author: "作者名"
summary: "文章摘要，显示在列表页面"
tags: ["tag1", "tag2", "tag3"]
---

# 文章开始

这里是文章的正文内容...

## 副标题

更多内容...
```

### Front Matter 字段说明

- **title** (必填): 文章标题
- **date** (必填): 发布日期，格式 `YYYY-MM-DD`
- **author** (必填): 作者名
- **summary** (可选): 文章摘要
- **tags** (可选): 标签数组

### 支持的 Markdown 语法

- 标题、段落、列表
- 代码块（带语法高亮）
- 表格、引用块
- 链接、图片
- GitHub Flavored Markdown（删除线、任务列表等）

## 🚀 部署到 Vercel

### 方案 1：使用 Vercel 官方界面

1. 将项目推送到 GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/username/juju.git
git branch -M main
git push -u origin main
```

2. 访问 [Vercel](https://vercel.com)，使用 GitHub 账户登录

3. 点击 "Import Project"，选择 `juju` 仓库

4. 框架自动选择为 Next.js，点击 Deploy

### 方案 2：使用 Vercel CLI

1. 安装 Vercel CLI

```bash
npm i -g vercel
```

2. 部署

```bash
vercel
```

### 自定义域名

1. 在 Vercel 项目设置中添加域名
2. 更新域名的 DNS 配置（通常是 CNAME 记录）
3. HTTPS 会自动配置

## 📁 项目结构

```
juju/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # 全局布局
│   │   ├── page.tsx            # 首页（文章列表）
│   │   ├── posts/[slug]/       # 文章详情页
│   │   ├── globals.css         # 全局样式
│   │   └── favicon.ico         # 网站图标
│   ├── components/             # React 组件
│   ├── lib/
│   │   ├── posts.ts           # 文章系统核心
│   │   ├── markdown.ts        # Markdown 解析
│   │   └── types.ts           # TypeScript 类型
│   └── styles/                # 其他样式文件
├── public/                    # 静态资源
├── posts/                     # Markdown 文章
├── next.config.js            # Next.js 配置
├── tsconfig.json             # TypeScript 配置
├── tailwind.config.ts        # Tailwind 配置
└── package.json              # 项目依赖
```

## 🎨 自定义

### 修改博客标题和描述

编辑 `src/app/layout.tsx`：

```typescript
export const metadata: Metadata = {
  title: '你的博客标题',
  description: '你的博客描述',
};
```

### 修改颜色和样式

1. 编辑 `src/app/globals.css` 修改全局样式
2. 编辑 `tailwind.config.ts` 自定义 Tailwind 主题

### 添加导航菜单

在 `src/app/layout.tsx` 中修改 Header 部分

## 📊 生产环境优化

### 性能指标

- 首页加载时间: < 1s
- 文章页面加载时间: < 500ms
- Lighthouse 分数: > 90

### SEO 优化

- 自动生成 meta 标签
- 规范的 HTML 结构
- 快速的页面加载

## 🔄 更新文章

### 本地更新

1. 编辑或创建 `/posts` 中的 Markdown 文件
2. 提交到 Git：

```bash
git add posts/
git commit -m "Update articles"
git push
```

3. Vercel 自动触发重新构建，更新会在几分钟内生效

### ISR（增量静态重新生成）

文章详情页面设置为 24 小时重新验证一次。如需立即更新，可在 Vercel Dashboard 中手动触发重新构建。

## 🐛 故障排除

### 页面 404 错误

确保文章文件的文件名与 URL slug 对应。例如，`/posts/my-first-post` 应对应 `posts/my-first-post.md`。

### 样式不生效

运行 `npm run build` 重新构建项目。如果在开发环境中样式仍未生效，尝试清除 `.next` 文件夹：

```bash
rm -rf .next
npm run dev
```

### Markdown 渲染有问题

检查 Front Matter 的 YAML 格式是否正确。日期必须为 `YYYY-MM-DD` 格式。

## 🚀 扩展功能（未来计划）

- [ ] 搜索功能
- [ ] 分类页面
- [ ] 评论系统（Giscus）
- [ ] 暗黑模式开关
- [ ] RSS Feed
- [ ] 阅读时间显示
- [ ] 目录导航（TOC）

## 📄 许可证

MIT

## 💬 反馈

如有问题或建议，欢迎提出！

---

**快乐写作！** 📝
