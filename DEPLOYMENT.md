# 部署指南

## 🚀 快速开始

你的个人博客网站已经完全构建好了！现在可以部署到 Vercel。

## 📋 前置要求

- GitHub 账户
- Vercel 账户（可使用 GitHub 账户登录）
- 已安装 Git

## 部署步骤

### 步骤 1：上传到 GitHub

1. 访问 [GitHub](https://github.com/new) 创建新仓库
   - 仓库名：`juju`（或你喜欢的名字）
   - 不要初始化 README、.gitignore 或 license

2. 在本项目目录中添加远程仓库：

```bash
git remote add origin https://github.com/你的用户名/juju.git
git branch -M main
git push -u origin main
```

### 步骤 2：部署到 Vercel

#### 方案 A：使用 Vercel 官方网站（推荐）

1. 访问 [Vercel](https://vercel.com)，使用 GitHub 账户登录

2. 点击 **"Add New..."** → **"Project"**

3. 选择 **"Import Git Repository"**

4. 搜索并选择你的 `juju` 仓库

5. 保持默认设置：
   - Framework：Next.js（会自动检测）
   - Build Command：`npm run build`
   - Output Directory：`.next`

6. 点击 **"Deploy"** 按钮

7. 等待部署完成（通常需要 2-3 分钟）

#### 方案 B：使用 Vercel CLI

1. 安装 Vercel CLI：

```bash
npm i -g vercel
```

2. 在项目目录中运行：

```bash
vercel
```

3. 按照提示完成部署

## 配置自定义域名

### 添加自定义域名

1. 部署成功后，访问你的 [Vercel Dashboard](https://vercel.com/dashboard)

2. 选择 `juju` 项目

3. 进入 **Settings** → **Domains**

4. 点击 **"Add"** 按钮

5. 输入你的自定义域名（例：`myblog.com`）

6. 根据域名提供商的指引，更新 DNS 配置

### DNS 配置示例

如果你的域名提供商是 Namecheap、阿里云等，通常需要：

- **CNAME 记录**：将 `www` 指向 `cname.vercel-dns.com`
- **A 记录**：将 `@` 指向 Vercel 提供的 IP 地址

Vercel 会在你添加域名时提供具体的 DNS 记录。

## ✨ 部署后的步骤

### 验证部署

1. 访问你的部署 URL（例如：`https://juju-abc123.vercel.app`）

2. 检查：
   - [ ] 首页能正确显示文章列表
   - [ ] 能点击文章进入详情页
   - [ ] Markdown 内容正确渲染
   - [ ] 页面加载速度快

### 自动部署配置

Vercel 已自动配置了 GitHub 集成：

- 每次 `git push` 到 `main` 分支时，会自动触发部署
- 部署失败时会发送邮件通知
- 可在 Vercel Dashboard 中查看部署历史

### 环境变量（如需要）

如果你的项目需要环境变量：

1. 在 Vercel Dashboard 进入项目 **Settings**

2. 选择 **Environment Variables**

3. 添加所需的环境变量

4. 重新部署

## 📝 发布新文章

部署后，发布新文章只需：

1. 在 `/posts` 目录中创建新的 `.md` 文件

2. 编写文章（按照格式要求）

3. 提交并推送到 GitHub：

```bash
git add posts/new-article.md
git commit -m "Add new article: new article title"
git push
```

4. Vercel 自动触发部署，新文章在几分钟内上线

## 🔄 更新内容

### 更新博客标题或描述

编辑 `src/app/layout.tsx`：

```typescript
export const metadata: Metadata = {
  title: '你的新标题',
  description: '你的新描述',
};
```

然后提交并推送：

```bash
git add src/app/layout.tsx
git commit -m "Update blog metadata"
git push
```

### 修改样式

编辑 `src/app/globals.css` 或 `tailwind.config.ts`，然后提交并推送。

## 🐛 常见问题

### Q: 部署后页面显示 404

**A:** 检查是否有构建错误。在 Vercel Dashboard 中查看构建日志。

### Q: 新文章上传后没有显示

**A:** 
1. 确认文件名正确（使用 kebab-case）
2. 确认 YAML Front Matter 格式正确
3. 等待 Vercel 部署完成（检查 Deployments 标签）
4. 如需立即更新，在 Vercel 中点击 "Redeploy"

### Q: 样式在部署后丢失

**A:** 清除浏览器缓存，或在部署后等待 CDN 缓存更新（通常 5 分钟内）

### Q: 如何回滚到之前的版本

**A:** 在 Vercel Dashboard 的 Deployments 标签中，找到之前的部署，点击三点菜单选择 "Promote to Production"

## 📊 性能监控

Vercel 内置了分析工具：

1. 在 Dashboard 中查看 **Analytics**

2. 可以看到：
   - Web Core Vitals 分数
   - 平均响应时间
   - 流量统计

## 💡 优化建议

1. **启用图片优化**：使用 Next.js `Image` 组件处理文章中的图片

2. **压缩文章图片**：在上传前压缩图片文件

3. **使用 CDN**：Vercel 自动提供全球 CDN 服务

4. **定期备份**：GitHub 自动保存所有版本

## 🆘 获取帮助

- [Vercel 文档](https://vercel.com/docs)
- [Next.js 文档](https://nextjs.org/docs)
- [GitHub 帮助](https://help.github.com)

---

祝你的博客上线成功！🎉
