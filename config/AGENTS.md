# AGENTS.md — 傩戏 · 千面神灵的召唤

## 项目概览

傩戏文化数字体验网站，基于 Vite + Vue 3 + TypeScript 构建。以"仪式性进入"为交互隐喻，通过五步仪式入口、五方傩境布局、时间轴、面具图谱等模块，呈现傩戏的巫风文化与千年传承。

## 技术栈

- **框架**: Vue 3.5 (Composition API, `<script setup>`)
- **构建**: Vite 8
- **语言**: TypeScript 6
- **路由**: Vue Router 4
- **样式**: 纯 CSS (CSS Variables + Scoped Styles)，无 CSS 框架
- **字体**: Google Fonts (ZCOOL XiaoWei, Noto Serif SC, ZCOOL QingKe HuangYou, Ma Shan Zheng)

## 项目结构

```
src/
├── main.ts              # 入口，挂载路由
├── App.vue              # 根组件，含页面切换动画
├── router/index.ts      # 路由配置（/ → 仪式页, /home → 主页, /timeline → 时间轴, /masks → 面具）
├── views/
│   ├── RitualPage.vue   # 入口仪式页 — 请神开坛（五步仪式交互）
│   ├── HomePage.vue     # 五方傩境主页（方位布局，五境入口）
│   ├── TimelinePage.vue # 傩源流变时间轴（篝火串联，可展开）
│   └── MaskGallery.vue  # 千面傩神面具展示（网格+详情面板）
├── styles/
│   ├── variables.css    # Design Tokens（配色、字体、缓动曲线）
│   └── global.css       # 全局样式（重置、噪点纹理、动画、通用组件类）
└── assets/              # 静态资源
```

## 关键设计约束（来自 DESIGN.md）

- **禁止**: 紫色/蓝色系、丝滑过渡、圆角卡片、渐变背景、emoji/现代icon、白色大面积极背景
- **必须**: 暗色主调(#0a0a0f)、顿挫动效(cubic-bezier(0.34,1.56,0.64,1))、直角/切角、烛金强调色
- **字体**: 标题用 ZCOOL XiaoWei，正文用 Noto Serif SC，仪式步骤用 ZCOOL QingKe HuangYou

## 开发命令

```bash
pnpm dev        # 启动开发服务器 (端口5000)
pnpm build      # TypeScript 检查 + 构建
```

## 沙箱环境注意事项

- **Vite HMR 兼容**：沙箱代理环境与 Vite 的 HMR WebSocket 客户端不兼容，会导致 `SyntaxError: Unexpected token '.'`。通过三个自定义 Vite 插件解决：
  1. `removeViteClient` — 从 HTML 中移除 Vite 注入的 `/@vite/client` 脚本
  2. `viteClientStub` — 提供空实现的 `/@vite/client` 存根（CSS 注入仍可用）
  3. `transpileOptionalChaining` — 将预构建依赖中的 `?.` 转为兼容的三元表达式
- **路由模式**：使用 `createWebHashHistory()` 而非 `createWebHistory()`，因为沙箱代理不支持 SPA fallback
- **控制台错误**：`SyntaxError` 来自沙箱 DevTools bridge，不影响页面渲染

## 路由

| 路径 | 名称 | 页面 |
|------|------|------|
| `/` | ritual | 入口仪式页 |
| `/home` | home | 五方傩境主页 |
| `/timeline` | timeline | 傩源流变时间轴 |
| `/masks` | masks | 千面傩神面具展示 |
