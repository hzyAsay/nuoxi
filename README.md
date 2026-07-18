# 傩戏 · 千面神灵的召唤

> 国家级非物质文化遗产 · 傩文化数字博物馆

一个以"仪式性进入"为交互隐喻的傩戏文化数字体验网站。踏入深夜祠堂，油灯如豆，一面傩面具悬于梁下——这不是浏览一个网站，而是踏入一场傩仪。

---

## 技术栈

| 分类 | 技术 | 版本 |
|------|------|------|
| 框架 | Vue 3 + React 18 | Vue 3.5 / React 18.2 |
| 语言 | TypeScript | 5.3 |
| 构建 | Vite | 5.0 |
| 样式 | Tailwind CSS | 3.4 |
| 3D渲染 | Three.js | 0.160 |
| 动画 | framer-motion | 10.16 |
| 路由 | Vue Router + React Router | Vue Router 5 / React Router 6 |

### 混合架构说明

本项目采用 **Vue 3 + React 混合架构**，通过自定义路由协调机制实现：

- **Vue 3** 负责仪式入口页、时间轴页、面具展示页（复杂交互与动画）
- **React 18** 负责五方傩境主页（Three.js粒子效果与复杂布局）

路由切换由 [main.tsx](file:///d:/Asay/Documents/设计/未来设计师/nuoxi/src/main.tsx) 中的 `renderRoute()` 函数统一管理，根据 hash 路径动态挂载对应框架的应用实例。

---

## 页面结构

| 路径 | 页面 | 框架 | 功能描述 |
|------|------|------|----------|
| `/` | 入口仪式页 | Vue | 请神开坛，五步仪式交互（净坛→请神→献供→颂咒→开面） |
| `/home` | 五方傩境主页 | React | 五方方位布局，令牌式交互，Three.js粒子背景 |
| `/timeline` | 傩源流变时间轴 | Vue | 纵向时间轴，篝火串联，远古至当代流派演进 |
| `/masks` | 千面傩神面具展示 | Vue | 面具网格展示，详情面板交互 |

---

## 设计理念

### 视觉气质

关键词：**巫风·厉色·烛火·粗木·铜锈·烟尘**

深夜祠堂，油灯如豆。一切交互都应带"仪式感"：缓、沉、顿挫，如傩舞的步法——踩一步，震一下。

### 配色方案

| 色名 | 色值 | 意象来源 |
|------|------|---------|
| 玄夜 | `#0a0a0f` | 无月之夜，祠堂深处 |
| 烛金 | `#c8a44e` | 油灯火苗，鎏金面具 |
| 傩红 | `#b83230` | 朱砂点额，傩面唇色 |
| 灰烬 | `#2a2a2e` | 燃尽的香灰，铜锈 |
| 骨白 | `#e8e0d4` | 牛骨面具底色，宣纸 |
| 铜绿 | `#4a7c6f` | 老铜锣锈色，经年法器 |

### 动效原则

- **运动性格**：顿挫有力，非丝滑过渡，如"踩步"般有重量感
- **缓动曲线**：`cubic-bezier(0.34, 1.56, 0.64, 1)` — 先慢后快再顿住
- **页面切换**：黑幕遮罩→蜡烛燃起→内容渐现，模拟"点灯入场"

### 设计禁忌

- ❌ 禁止使用紫色、蓝色系（傩戏不属于"仙侠"或"赛博"）
- ❌ 禁止丝滑/弹性过渡（太"轻"，没有仪式感）
- ❌ 禁止圆角卡片（傩是粗犷的，不是精致的）
- ❌ 禁止渐变色背景（用纯色+纹理叠加代替）
- ❌ 禁止 emoji/现代 icon（用傩纹/铜纹/符箓元素替代）
- ❌ 禁止白色大面积背景（暗色为主，留白用"暗留白"）

---

## 项目结构

```
nuoxi/
├── src/                      # 源代码目录
│   ├── main.tsx              # 入口，混合路由协调
│   ├── App.tsx               # React 根组件
│   ├── index.css             # Tailwind 基础样式
│   ├── styles/
│   │   ├── global.css        # 全局样式与动画
│   │   └── variables.css     # Design Tokens（配色、字体、缓动曲线）
│   ├── views/
│   │   ├── RitualPage.vue    # 入口仪式页 — 请神开坛（五步仪式）
│   │   ├── HomePage.tsx      # 五方傩境主页（Three.js粒子背景）
│   │   ├── TimelinePage.vue  # 傩源流变时间轴
│   │   ├── MaskGallery.vue   # 千面傩神面具展示
│   │   ├── TestPage.vue      # 测试页面
│   │   ├── RitualPageWrapper.tsx  # 仪式页包装组件
│   │   └── sections/         # 主页各板块子组件
│   │       ├── SectionDrama.tsx
│   │       ├── SectionInheritors.tsx
│   │       ├── SectionIntro.tsx
│   │       ├── SectionOrigins.tsx
│   │       └── SectionRoles.tsx
│   └── assets/               # 静态资源（图片、音频、GLB模型）
├── public/                   # 静态资源（背景音乐、3D模型等）
├── scripts/
│   └── generate-local-html.mjs  # 本地HTML生成脚本
├── dist/                     # 构建输出目录
├── config/                    # 配置文件目录（开发工作目录）
│   ├── package.json
│   ├── vite.config.ts        # Vite配置（含沙箱兼容插件）
│   ├── tsconfig.json
│   ├── tsconfig.node.json
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── AGENTS.md             # 项目概览与设计约束
├── index.html
├── open-local.html
└── README.md
```

### 目录结构说明

> **重要**：项目的配置文件（`package.json`、`vite.config.ts` 等）位于 `config/` 子目录中，开发命令需要在此目录下执行。源代码和静态资源位于项目根目录的 `src/` 和 `public/` 中。

---

## 开发命令

> **注意**：开发命令需要在 `config/` 目录下执行。

```bash
# 进入项目工作目录
cd config

# 安装依赖
pnpm install

# 启动开发服务器 (端口 5000)
pnpm dev

# TypeScript 检查 + 构建 + 生成本地HTML
pnpm build

# 预览构建结果
pnpm preview
```

---

## 核心功能

### 1. 入口仪式页（请神开坛）

- 全屏暗场，中央展示 3D 傩面具模型（Three.js）
- 五步仪式按钮环绕：净坛→请神→献供→颂咒→开面
- 每完成一步，面具对应区域亮起烛金色光芒
- 集齐五步后，面具双目睁开，自动跳转至主页
- 文化碎片（古籍引文）漂浮于页面，可收集查看
- 实时时辰显示（十二时辰系统）

### 2. 五方傩境主页

- 五方方位布局（东、南、西、北、中）
- 令牌式交互卡片，悬停展开详细信息
- Three.js 粒子系统模拟烟雾与火星效果
- 竖向古篆符文雨背景动画
- 五个板块：傩戏总叙、千面神灵、古戏流芳、寻根之旅、匠心不灭

### 3. 傩源流变时间轴

- 纵向时间轴，篝火串联
- 远古→商周→汉唐→宋元→当代，每个节点可展开详情
- 动态火焰光效与粒子动画

### 4. 千面傩神面具展示

- 网格布局展示各类傩面具
- 详情面板交互，展示面具背景与文化内涵

---

## 技术亮点

### 沙箱环境兼容

项目包含三个自定义 Vite 插件解决沙箱代理环境兼容性问题：

1. **`removeViteClient`** — 从 HTML 中移除 Vite 注入的 `/@vite/client` 脚本
2. **`viteClientStub`** — 提供空实现的 `/@vite/client` 存根（CSS 注入仍可用）
3. **`transpileOptionalChaining`** — 将预构建依赖中的 `?.` 转为兼容的三元表达式

### 3D 渲染

- 使用 Three.js 加载 GLB 格式傩面具模型
- 自定义着色器实现粒子系统（烟雾、火星效果）
- 视差鼠标追踪，面具跟随目光转动

### 音频系统

- 背景音乐控制（BGM）
- 仪式步骤音效（蓄力声、锣声）
- Web Audio API 降级方案

---

## 部署说明

### 开发环境

```bash
pnpm dev --host 0.0.0.0 --port 5000
```

### 生产构建

```bash
pnpm build
```

构建产物位于 `dist/` 目录，包含：
- 静态资源（JS、CSS、图片、音频）
- 本地 HTML 文件（`local.html`）
- GLB 3D 模型

### 注意事项

- 路由模式使用 `createWebHashHistory()`，因为沙箱代理不支持 SPA fallback
- 构建后会生成 `local.html`，可直接在浏览器中打开（无需服务器）

---

## 浏览器兼容性

- Chrome / Edge（推荐）
- Firefox
- Safari

> 注：由于使用了 WebGL 2 和现代 CSS 特性，建议使用最新版本浏览器。

---

## 许可证

本项目仅供学习研究使用，所有傩文化相关素材版权归原作者所有。