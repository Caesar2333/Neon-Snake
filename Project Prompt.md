你现在要基于当前项目开发一个现代化的贪吃蛇 Web 游戏站点。请严格遵守项目根目录 AGENTS.md 的技术栈、架构和动画规则。

## 项目目标

做一个高完成度的现代贪吃蛇网站，不是简单 demo。用户打开首页后，可以直接开始玩游戏，并且有清晰的视觉设计、游戏状态、分数系统、难度选择、移动端控制和适度动画。

项目风格参考：

1. Google Snake：
   - 参考它的核心玩法、棋盘网格、轻松明亮的游戏体验、分数和重开体验。
   - 不要复制 UI，但要学习它“即开即玩”的清晰体验。

2. slither.io：
   - 参考它的蛇身体质感、发光食物、游戏氛围和视觉张力。
   - 不做多人在线，不做联网对战，只借鉴视觉手感。

3. Snake.io：
   - 参考它的移动端友好、存活挑战、排行榜/最高分感觉。
   - 只实现本地最高分，不做真实在线排行榜。

4. Dribbble / Behance 上的 snake game UI：
   - 参考卡片布局、游戏面板、菜单页、按钮质感、现代游戏站点视觉。
   - 不要照抄。

## 技术栈要求

使用：

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- Motion for React
- Zustand
- lucide-react

可选：

- Anime.js 只允许用于非常局部的特殊视觉效果，例如 logo 开场、分数爆裂、SVG/path 动画。
- 不要用 Anime.js 做普通按钮、卡片、弹窗、游戏面板交互。
- 不要让 Motion 和 Anime.js 控制同一个元素的同一个属性。

## 架构要求

请按照下面的结构组织代码。若当前项目已有不同结构，请在不破坏现有结构的前提下保持接近该结构：

src/
  app/
    layout.tsx
    page.tsx
    globals.css

  components/
    ui/
      // shadcn/ui components

    game/
      SnakeGameShell.tsx
      GameBoard.tsx
      GameCell.tsx
      GameHud.tsx
      GameControls.tsx
      GameOverlay.tsx
      DifficultySelector.tsx
      MobileDpad.tsx
      ScoreCard.tsx
    
    landing/
      HeroSection.tsx
      FeatureCards.tsx
      HowToPlaySection.tsx

  lib/
    game/
      constants.ts
      types.ts
      engine.ts
      collision.ts
      food.ts
      direction.ts
      storage.ts

    utils.ts

  store/
    snake-game-store.ts

  hooks/
    useSnakeGameLoop.ts
    useKeyboardControls.ts
    useSwipeControls.ts
    useReducedMotion.ts

## 组件边界要求

1. app/page.tsx 尽量保持 Server Component，只负责页面布局和组合。
2. 只有需要状态、事件、浏览器 API、Motion、Zustand 的组件才添加 `"use client"`。
3. 游戏核心逻辑必须放在 lib/game 中，不要塞进 React 组件。
4. React 组件只负责渲染、事件绑定和状态展示。
5. Zustand store 只管理跨组件共享的游戏状态，不要滥用。
6. 不要写大型 custom CSS。优先 Tailwind。
7. shadcn/ui 用于 Button、Card、Badge、Tabs、Dialog、Tooltip 等基础 UI。
8. lucide-react 用于图标。

## 游戏功能要求

必须实现：

1. 游戏状态：
   - idle
   - running
   - paused
   - game-over

2. 核心玩法：
   - 蛇自动移动
   - 吃到食物后身体变长
   - 吃到食物后分数增加
   - 撞墙游戏结束
   - 撞到自己游戏结束
   - 重新开始

3. 控制：
   - 键盘方向键
   - WASD
   - 移动端方向按钮
   - 移动端 swipe 手势，如果实现简单可靠的话

4. UI：
   - 首页 Hero
   - 游戏棋盘
   - 当前分数
   - 最高分
   - 当前难度
   - Start / Pause / Resume / Restart
   - Game Over overlay
   - How to play 说明区

5. 难度：
   - Easy
   - Normal
   - Hard
   - 不同难度对应不同移动速度

6. 本地存储：
   - 使用 localStorage 保存 high score
   - 封装在 lib/game/storage.ts 中
   - 注意 SSR 安全，不要在 Server Component 直接访问 window/localStorage

7. 响应式：
   - 桌面端：介绍区 + 游戏区可以左右布局
   - 移动端：游戏棋盘优先，上下布局
   - 移动端控制按钮要足够大，适合触摸

## 游戏逻辑要求

请用纯 TypeScript 编写游戏引擎逻辑，至少包含这些类型：

- Position
- Direction
- GameStatus
- Difficulty
- GameState

lib/game/engine.ts 应该包含或组合这些能力：

- createInitialGameState
- getNextHeadPosition
- moveSnake
- changeDirection
- detectWallCollision
- detectSelfCollision
- generateFood
- checkFoodCollision
- calculateNextState

要求：

1. 禁止 180 度反向移动，例如向右时不能立刻向左。
2. 食物不能生成在蛇身体上。
3. 游戏循环应该稳定，不要因为 React rerender 导致多个 interval 同时运行。
4. 游戏暂停时不移动。
5. Game Over 后停止游戏循环。

## Zustand store 要求

store 文件：src/store/snake-game-store.ts

建议包含：

- status
- snake
- food
- direction
- nextDirection
- score
- highScore
- difficulty
- boardSize
- theme
- startGame()
- pauseGame()
- resumeGame()
- restartGame()
- setDirection()
- setDifficulty()
- setTheme()
- tick()

注意：

1. tick() 只推进一帧游戏状态。
2. useSnakeGameLoop 根据 status 和 difficulty 调用 tick。
3. 不要把 interval 直接乱写在组件里。

## 动画要求

遵守三层策略：

1. Tailwind：
   - hover
   - focus
   - active
   - selected
   - transition
   - scale / shadow / ring 等简单反馈

2. Motion for React：
   - 页面进入
   - 卡片 stagger
   - Game Over overlay 弹出
   - 分数变化轻微 pop
   - 食物出现轻微 pop
   - 难度选择切换

3. Anime.js：
   - 默认不要用。
   - 只有当需要特殊视觉效果时才使用。
   - 使用时必须清理动画。
   - 不要和 Motion 控制同一元素属性。

所有动画都必须尊重 prefers-reduced-motion。

## 视觉风格要求

整体风格：

- 现代
- 干净
- 有游戏感
- 不要幼稚
- 不要赛博朋克过度
- 细节要有手感

建议视觉方向：

- 深色背景 + 发光棋盘，或者浅色 Google Snake 风格
- 棋盘使用 subtle grid
- 蛇头和蛇身有区分
- 食物有轻微 glow / pop
- Card 有圆角、边框、柔和阴影
- 按钮 hover 有 lift，active 有 press，selected 有 pop
- Game Over overlay 要精致，不能只是 alert

## 页面内容

首页至少包含：

1. HeroSection
   - 标题
   - 简短说明
   - Start Playing 按钮
   - 当前最高分展示

2. Game Section
   - 游戏棋盘
   - HUD
   - 控制按钮
   - 难度选择
   - 移动端方向键

3. FeatureCards
   - Fast rounds
   - Local high score
   - Mobile friendly
   - Smooth motion

4. HowToPlaySection
   - 使用方向键或 WASD 控制
   - 吃食物得分
   - 避免撞墙和撞到自己
   - 挑战最高分

## 开发顺序

请严格按照下面三步执行：

### 第一步：结构 + 核心逻辑

1. 检查现有项目结构和依赖。
2. 创建 lib/game 下的类型和纯逻辑文件。
3. 创建 Zustand store。
4. 创建 useSnakeGameLoop、useKeyboardControls。
5. 实现最小可玩的 GameBoard。
6. 确保 Start / Pause / Resume / Restart 可用。
7. 确保 TypeScript 没有错误。

这一阶段不要过早做复杂动画。

### 第二步：UI + 响应式

1. 使用 shadcn/ui 的 Card、Button、Badge、Tabs 或其他合适组件。
2. 完成 SnakeGameShell、GameHud、GameControls、DifficultySelector、MobileDpad、GameOverlay。
3. 完成 HeroSection、FeatureCards、HowToPlaySection。
4. 用 Tailwind 完成响应式布局。
5. 移动端控制按钮要足够大。
6. 棋盘大小要适配不同屏幕。

### 第三步：动效 + polish + 验证

1. 用 Motion 添加页面入场、卡片 stagger、overlay 动画、食物 pop、分数 pop。
2. 用 Tailwind 完成 hover / active / selected 手感。
3. 检查 prefers-reduced-motion。
4. 检查 Motion 和 CSS transform 冲突。
5. 检查桌面端和移动端布局。
6. 运行 lint、typecheck、build。
7. 清理无用代码和无用依赖。
8. 不要留下 console.log。
9. 不要生成大段 custom CSS。

## 验收标准

最终结果必须满足：

1. `npm run build` 可以通过。
2. TypeScript 类型安全。
3. 游戏可以正常开始、暂停、继续、重开。
4. 蛇可以移动、吃食物、增长、计分。
5. 撞墙和撞自己会 Game Over。
6. 最高分可以保存在 localStorage。
7. 桌面端和移动端都可玩。
8. UI 看起来像完整网站，不像简单 demo。
9. 动画有手感，但不过度。
10. 代码结构清晰，游戏逻辑和 UI 分离。
11. 不要把所有东西写进一个大组件。
12. 不要随意新增不必要依赖。