---
title: 欢迎使用 Hexo BearSimple 主题
date: 2026-12-25 08:00:00
categories:
  - 建站笔记
tags:
  - Hexo
  - BearSimple
  - 静态博客
---

这是一篇示例文章，用于展示 **Hexo BearSimple** 主题的排版、目录、代码高亮、图片灯箱以及侧边栏组件效果。

## 设计理念

本主题完整移植自 [typecho-bearsimple](https://github.com/Lao5-0ss/typecho-bearsimple) 的视觉风格，保留原版清爽简约的卡片布局、SmartMenus 导航栏、侧边栏博主信息卡、分类树、时光沙漏、暗黑模式以及文章选项面板（字体与字号切换）。

## 常用写作命令

使用 Hexo 写作非常简单，只需在项目根目录执行：

```bash
# 新建文章
npx hexo new "我的新文章"

# 本地预览
npx hexo server

# 生成静态文件
npx hexo clean && npx hexo generate
```

## 主题配置说明

所有主题外观选项都集中在 `themes/bearsimple/_config.yml` 中，你可以按需修改：

1. **文章列表卡片风格**：支持 `pic`（带封面图卡片）与 `simple`（极简文字卡片）。
2. **自定义文章封面**：在文章 Front-Matter 中添加 `cover: /path/to/image.jpg` 即可。
3. **侧边栏模块**：可独立开关博主卡片、搜索框、文章分类、最近文章、标签云、时光沙漏与友情链接。

> 简洁清新淡雅，让写作回归内容本身。
