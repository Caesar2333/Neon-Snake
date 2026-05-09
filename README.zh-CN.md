# Cyber Snake（赛博贪吃蛇）

> 一个基于 Next.js 的现代响应式贪吃蛇游戏 — 4 套主题、中英双语、纯 TypeScript 游戏引擎。

<p align="center">
  <span>🇨🇳 中文</span>
  &nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="./README.md">🇬🇧 English</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16.2-black?logo=next.js" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React-19.2-61DAFB?logo=react" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript" alt="TypeScript 5.7" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss" alt="Tailwind CSS 4" />
  <img src="https://img.shields.io/badge/shadcn/ui-latest-000000?logo=shadcnui" alt="shadcn/ui" />
  <img src="https://img.shields.io/badge/Motion-latest-FF69B4" alt="Motion" />
  <img src="https://img.shields.io/badge/Zustand-5-DC5E00?logo=react" alt="Zustand 5" />
  <img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT License" />
</p>

---

## 功能特性

- **18×18 游戏棋盘**，墙壁环绕（蛇穿墙后从对面出现）。
- **3 种难度** — 简单（190ms/步）、普通（135ms/步）、困难（90ms/步）。
- **全方位操控** — 键盘（方向键 + WASD）、滑动手势、移动端 D-pad。
- **禁止 180 度掉头** — 引擎阻止瞬间反向，防止撞到自身。
- **计分与本地最高分** — 当前得分实时更新；最高分持久化保存至 `localStorage`。
- **4 套视觉主题** — Neon（深色）、Apple（浅色）、Cursor（暖色）、Anthropic（象牙色）。完全由 CSS 自定义属性驱动。
- **中英双语界面** — 运行时一键切换。
- **`prefers-reduced-motion` 支持** — 所有动画遵循系统减弱动效设置。
- **FOUC 预防** — 内联 `<script>` 在 React 水合之前从 `localStorage` 读取已保存的主题。
- **弹簧动画** — 蛇身布局、食物弹出、得分弹跳、卡片交错入场、游戏结束覆盖层。

---

## 技术栈

| 层级 | 技术 |
|-------|-----------|
| 框架 | [Next.js 16](https://nextjs.org/)（App Router） |
| UI 库 | [React 19](https://react.dev/) |
| 语言 | [TypeScript 5.7](https://www.typescriptlang.org/) |
| 样式 | [Tailwind CSS 4](https://tailwindcss.com/) |
| 组件原语 | [shadcn/ui](https://ui.shadcn.com/) + [radix-ui](https://www.radix-ui.com/) |
| 动画 | [Motion](https://motion.dev/)（framer-motion 继任者） |
| 状态管理 | [Zustand 5](https://zustand.docs.pmnd.rs/) |
| 图标 | [lucide-react](https://lucide.dev/) |

---

## 玩法说明

| 操作 | 方法 |
|--------|--------|
| 开始 / 暂停 / 继续 | 点击 **开始** 按钮；再次点击暂停；第三次点击继续。 |
| 重新开始 | 点击 **重新开始**（运行中、已暂停或游戏结束状态均可）。 |
| 移动（桌面端） | 方向键或 WASD。 |
| 移动（移动端） | 在棋盘上滑动，或点击下方的 3×3 方向面板。 |
| 切换主题 | 点击游戏头部中的主题图标（⚡🎨🖱️💎）。 |
| 切换语言 | 点击游戏头部中的 **EN / 中文** 按钮。 |

### 游戏规则

1. 操控蛇头吃发光食物，蛇身增长，得分 **+10**。
2. 避开墙壁（会穿墙传送）和自身身体。
3. 不能 180 度掉头 — 引擎已做限制。
4. 选择更高难度可获得更快的游戏节奏和更大的挑战。

---

## 主题一览

| 主题 | 风格 | 特征 |
|-------|-------|------------|
| **Neon**（默认） | 深色 / 赛博朋克 | 绿色蛇身、青色食物、发光棋盘阴影、按钮悬停抬升 |
| **Apple** | 浅色 / 简洁 | 蓝色蛇身、绿色食物、28px 大圆角、胶囊按钮（999px 圆角） |
| **Cursor** | 浅色 / 暖色工作室 | 橙色蛇身、4px 方角、多层阴影 |
| **Anthropic** | 浅色 / 暖象牙纸 | 黑色蛇身、陶土色食物、零圆角、锋利边框 |

主题通过 `[data-theme="..."]` CSS 自定义属性实现。选择持久化保存至 `localStorage`（键名 `snake-theme`），并在 React 水合前恢复（无样式闪烁）。

---

## 国际化

- **英语**（`en`）和 **简体中文**（`zh`）。
- 翻译文件位于 `src/lib/i18n/translations.ts`，按嵌套对象组织，通过点号路径访问（如 `t("game.score")`）。
- 语言选择持久化保存至 `localStorage`（键名 `snake-locale`）。

---

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev        # → http://localhost:3000

# 生产构建
npm run build

# 启动生产服务器
npm start

# 代码检查
npm run lint
```

**前置要求：** Node.js 18+（推荐 20+ LTS）和 npm。

---

## 项目结构

```
src/
├── app/                          # 入口、布局、全局 CSS
│   ├── globals.css               # Tailwind v4 + 4 套主题的 CSS 自定义属性
│   ├── layout.tsx                # 根布局、字体、FOUC 脚本、TooltipProvider
│   └── page.tsx                  # 服务端组件，组合 Hero → Game → Features → HowToPlay
│
├── lib/
│   ├── game/                     # 纯 TypeScript 引擎（零 React 依赖）
│   │   ├── types.ts              # GameState, Direction, Difficulty, Theme, Position
│   │   ├── constants.ts          # BOARD_SIZE, SCORE_PER_FOOD, DIFFICULTY_SPEED_MS
│   │   ├── engine.ts             # calculateNextState(), createInitialGameState()
│   │   ├── direction.ts          # resolveDirection() — 禁止 180 度掉头
│   │   ├── collision.ts          # 自碰撞检测 & 位置工具函数
│   │   ├── food.ts               # 随机食物生成（永远不会生成在蛇身上）
│   │   └── storage.ts            # localStorage 读写最高分
│   ├── i18n/
│   │   ├── translations.ts       # 中英文嵌套翻译对象
│   │   └── useI18n.ts            # Zustand store + useTranslation() hook
│   └── utils.ts                  # cn() — clsx + tailwind-merge
│
├── store/
│   └── snake-game-store.ts       # 单一 Zustand store，包装完整 GameState
│
├── hooks/
│   ├── useSnakeGameLoop.ts       # setInterval 游戏循环，带正确清理
│   ├── useKeyboardControls.ts    # 方向键 + WASD → setDirection()
│   ├── useSwipeControls.ts       # 触摸滑动手势检测（最小 24px 位移）
│   └── useReducedMotion.ts       # useSyncExternalStore → prefers-reduced-motion
│
└── components/
    ├── game/                     # 游戏 UI 组件
    │   ├── SnakeGameShell.tsx     # 编排器：连接 hooks + 子组件
    │   ├── GameBoard.tsx          # 18×18 CSS 网格，渲染 GameCell
    │   ├── GameCell.tsx           # 单格：空 / 蛇头 / 蛇身 / 食物
    │   ├── GameHud.tsx            # 得分、最高分、难度徽章、状态徽章
    │   ├── ScoreCard.tsx          # 分数展示卡片，带弹跳动画
    │   ├── GameControls.tsx       # 开始 / 暂停 / 继续 / 重新开始 按钮
    │   ├── GameOverlay.tsx        # 游戏结束覆盖层：奖杯、分数总结、再来一局
    │   ├── MobileDpad.tsx         # 3×3 方向面板（桌面端隐藏）
    │   └── DifficultySelector.tsx # 简单 / 普通 / 困难 标签页
    ├── landing/                   # 落地页模块
    │   ├── HeroSection.tsx        # 标题、副标题、CTA 按钮
    │   ├── FeatureCards.tsx       # 4 张功能卡片，带交错入场动画
    │   └── HowToPlaySection.tsx   # 4 步教学：转向 → 进食 → 生存 → 攀登
    └── ui/                        # shadcn/ui 原语
        ├── button.tsx             # CVA 按钮，5 种变体 + 尺寸选项
        ├── badge.tsx
        ├── card.tsx               # Card, CardHeader, CardTitle, CardContent 等
        ├── tabs.tsx               # Radix Tabs 封装
        ├── tooltip.tsx            # Radix Tooltip 封装（Portal）
        ├── ThemeSelector.tsx      # 4 个主题图标按钮
        └── LanguageToggle.tsx     # EN / 中文 切换按钮
```

---

## 架构

项目遵循清晰的**三层分离**架构：

```
┌─────────────────────────────────────────────────┐
│                  UI 层（React）                    │
│  Page → SnakeGameShell → Board / HUD / Controls   │
│  Hooks: game-loop, keyboard, swipe, reduced-motion │
├─────────────────────────────────────────────────┤
│               状态层（Zustand）                     │
│  snake-game-store.ts  ←  useI18n.ts               │
│  单一 store、扁平 GameState、操作方法               │
├─────────────────────────────────────────────────┤
│              引擎层（纯 TypeScript）                │
│  engine.ts → calculateNextState(state): GameState  │
│  collision.ts / direction.ts / food.ts / storage   │
│  零框架依赖，纯函数实现                              │
└─────────────────────────────────────────────────┘
```

**关键设计决策：**
- **纯引擎函数** — `calculateNextState()` 是一个纯函数，接收 `GameState` 返回新的 `GameState`。无类、无全局变量、无突变。核心逻辑可在任何环境中测试。
- **单一 Zustand store** — 完整 `GameState` 扁平存放在 store 中。`tick()` 等方法调用引擎并提交结果。
- **游戏循环作为 hook** — `useSnakeGameLoop` 管理 `setInterval`，按当前难度速度调用 `tick()`。`useEffect` 清理机制防止残留定时器。
- **输入抽象** — 键盘、滑动、D-pad 全部调用同一个 `setDirection()` store 方法。添加新的输入方式无需改动引擎。
- **CSS 主题** — 主题是 `[data-theme]` 选择器下的 CSS 自定义属性。store 仅负责持久化选择；组件逻辑在各主题间完全一致。
- **FOUC 预防** — `<head>` 中的 `dangerouslySetInnerHTML` 脚本在所有 React 代码运行之前读取 `localStorage("snake-theme")` 并设置 `data-theme`。

---

## 辅助功能

- 所有交互元素均带有 `aria-label` 属性（D-pad 按钮、主题选择器、语言切换）。
- 主题按钮使用 `aria-pressed` 表示选中状态。
- 游戏棋盘带有 `aria-label="Snake game board"` 标签。
- 禁用按钮使用 `cursor: not-allowed` 和 `disabled:pointer-events-none`。
- 通过 `useSyncExternalStore` 检测 `prefers-reduced-motion`，并传递给每个动画组件，按需跳过 `initial` / `animate` 值。

---

## 贡献指南

1. Fork 本仓库。
2. 创建特性分支：`git checkout -b feat/my-feature`。
3. 提交更改：`git commit -m "feat: add my feature"`。
4. 推送分支：`git push origin feat/my-feature`。
5. 提交 Pull Request。

**提交前检查清单：**
- [ ] `npm run lint` 通过。
- [ ] `npx tsc --noEmit` 零错误。
- [ ] `npm run build` 成功完成。
- [ ] 三种难度均手动游玩测试通过。

---

## 开源许可

[MIT](./LICENSE)

---

<p align="center">
  使用 Next.js、shadcn/ui 和 ❤️ 构建
</p>
