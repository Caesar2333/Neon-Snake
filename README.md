# Cyber Snake

> A modern, responsive Snake arcade built with Next.js — 4 themes, bilingual i18n, and a pure-TS game engine.

<p align="center">
  <a href="./README.zh-CN.md">🇨🇳 中文</a>
  &nbsp;&nbsp;|&nbsp;&nbsp;
  <span>🇬🇧 English</span>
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

## Features

- **18×18 game board** with wrap-around walls (the snake tunnels through edges).
- **3 difficulty levels** — Easy (190ms/tick), Normal (135ms/tick), Hard (90ms/tick).
- **Full control scheme** — keyboard (Arrow keys + WASD), swipe gestures, and a dedicated mobile D-pad.
- **No 180° reversal** — the engine blocks instant direction flips to prevent self-collision.
- **Score & persistent high score** — current score updates live; best score is saved to `localStorage`.
- **4 visual themes** — Neon (dark), Apple (light), Cursor (warm), Anthropic (ivory). Driven entirely by CSS custom properties.
- **Bilingual i18n** — English and Simplified Chinese, toggled at runtime.
- **`prefers-reduced-motion` support** — all animations respect the system setting.
- **FOUC prevention** — an inline `<script>` reads the saved theme from `localStorage` before React hydrates.
- **Spring animations** — snake body layout, food pop-in, score bumps, staggered card entries, and game-over overlay.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | [Next.js 16](https://nextjs.org/) (App Router) |
| UI Library | [React 19](https://react.dev/) |
| Language | [TypeScript 5.7](https://www.typescriptlang.org/) |
| Styling | [Tailwind CSS 4](https://tailwindcss.com/) |
| Component Primitives | [shadcn/ui](https://ui.shadcn.com/) + [radix-ui](https://www.radix-ui.com/) |
| Animation | [Motion](https://motion.dev/) (successor to framer-motion) |
| State Management | [Zustand 5](https://zustand.docs.pmnd.rs/) |
| Icons | [lucide-react](https://lucide.dev/) |

---

## How to Play

| Action | Method |
|--------|--------|
| Start / Pause / Resume | Click the **Start** button. Click again to pause; a third click resumes. |
| Restart | Click **Restart** (available while running, paused, or game-over). |
| Move (desktop) | Arrow keys or WASD. |
| Move (mobile) | Swipe on the board, or tap the 3×3 D-pad below. |
| Change theme | Click a theme icon (⚡🎨🖱️💎) in the game header. |
| Toggle language | Click **EN / 中文** in the game header. |

### Rules

1. Steer the snake toward glowing food to grow and earn **+10 points**.
2. Avoid walls (they wrap around) and your own body.
3. You cannot reverse direction 180° — the engine blocks it.
4. Pick a higher difficulty for a faster pace and a tougher challenge.

---

## Themes

| Theme | Style | Highlights |
|-------|-------|------------|
| **Neon** (default) | Dark / cyberpunk | Green snake, cyan food, glowing board shadow, `--_btn-hover-lift` |
| **Apple** | Light / clean | Blue snake, green food, 28px rounded corners, capsule buttons (999px radius) |
| **Cursor** | Light / warm studio | Orange snake, square 4px corners, layered drop shadows |
| **Anthropic** | Light / ivory paper | Black snake, terracotta food, zero border-radius, sharp borders |

Themes are implemented via `[data-theme="..."]` CSS custom properties. Your selection is persisted to `localStorage` under the key `snake-theme`, and restored before React hydrates (no flash of unstyled content).

---

## Internationalization

- **English** (`en`) and **Simplified Chinese** (`zh`).
- Translations live in `src/lib/i18n/translations.ts` as nested objects, accessed via dot-path keys (e.g. `t("game.score")`).
- Your language choice is persisted to `localStorage` (`snake-locale`).

---

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server
npm run dev        # → http://localhost:3000

# Production build
npm run build

# Start the production server
npm start

# Lint
npm run lint
```

**Prerequisites:** Node.js 18+ (recommended 20+ LTS) and npm.

---

## Project Structure

```
src/
├── app/                          # Entry, layout, global CSS
│   ├── globals.css               # Tailwind v4 + 4 theme blocks via CSS custom properties
│   ├── layout.tsx                # Root layout, fonts, FOUC script, TooltipProvider
│   └── page.tsx                  # Server component composing Hero → Game → Features → HowToPlay
│
├── lib/
│   ├── game/                     # Pure TypeScript engine (zero React dependency)
│   │   ├── types.ts              # GameState, Direction, Difficulty, Theme, Position
│   │   ├── constants.ts          # BOARD_SIZE, SCORE_PER_FOOD, DIFFICULTY_SPEED_MS
│   │   ├── engine.ts             # calculateNextState(), createInitialGameState()
│   │   ├── direction.ts          # resolveDirection() — blocks 180° reversal
│   │   ├── collision.ts          # Self-collision & position helpers
│   │   ├── food.ts               # Random food generation (never on the snake)
│   │   └── storage.ts            # localStorage read/write for high score
│   ├── i18n/
│   │   ├── translations.ts       # en/zh nested translation objects
│   │   └── useI18n.ts            # Zustand store + useTranslation() hook
│   └── utils.ts                  # cn() — clsx + tailwind-merge
│
├── store/
│   └── snake-game-store.ts       # Single Zustand store wrapping the full GameState
│
├── hooks/
│   ├── useSnakeGameLoop.ts       # setInterval game loop with proper cleanup
│   ├── useKeyboardControls.ts    # Arrow keys + WASD → setDirection()
│   ├── useSwipeControls.ts       # Touch swipe gesture detection (min 24px delta)
│   └── useReducedMotion.ts       # useSyncExternalStore → prefers-reduced-motion
│
└── components/
    ├── game/                     # Game UI components
    │   ├── SnakeGameShell.tsx     # Orchestrator: wires hooks + sub-components
    │   ├── GameBoard.tsx          # 18×18 CSS grid rendering GameCell instances
    │   ├── GameCell.tsx           # Single cell: empty / snake-head / snake-body / food
    │   ├── GameHud.tsx            # Score, best score, difficulty badge, status badge
    │   ├── ScoreCard.tsx          # Score display card with bump animation
    │   ├── GameControls.tsx       # Start / Pause / Resume / Restart buttons
    │   ├── GameOverlay.tsx        # Game-over card with trophy, score summary, replay
    │   ├── MobileDpad.tsx         # 3×3 D-pad for touch input (hidden on desktop)
    │   └── DifficultySelector.tsx # Easy / Normal / Hard via Tabs primitive
    ├── landing/                   # Landing page sections
    │   ├── HeroSection.tsx        # Headline, subtitle, CTA buttons
    │   ├── FeatureCards.tsx       # 4 feature cards with staggered entry animation
    │   └── HowToPlaySection.tsx   # 4-step guide: Steer → Eat → Survive → Climb
    └── ui/                        # shadcn/ui primitives
        ├── button.tsx             # CVA button with 5 variants + size options
        ├── badge.tsx
        ├── card.tsx               # Card, CardHeader, CardTitle, CardContent, etc.
        ├── tabs.tsx               # Radix Tabs wrapper
        ├── tooltip.tsx            # Radix Tooltip wrapper with Portal
        ├── ThemeSelector.tsx      # 4 theme icon buttons
        └── LanguageToggle.tsx     # EN / 中文 toggle
```

---

## Architecture

The project follows a clean **three-layer separation**:

```
┌─────────────────────────────────────────────────┐
│                 UI Layer (React)                  │
│  Page → SnakeGameShell → Board / HUD / Controls   │
│  Hooks: game-loop, keyboard, swipe, reduced-motion │
├─────────────────────────────────────────────────┤
│              State Layer (Zustand)                 │
│  snake-game-store.ts  ←  useI18n.ts               │
│  Single store, flat GameState, action methods      │
├─────────────────────────────────────────────────┤
│             Engine Layer (Pure TS)                 │
│  engine.ts → calculateNextState(state): GameState  │
│  collision.ts / direction.ts / food.ts / storage   │
│  Zero framework dependencies, pure functions only   │
└─────────────────────────────────────────────────┘
```

**Key decisions:**
- **Pure engine functions** — `calculateNextState()` is a pure function taking a `GameState` and returning a new `GameState`. No classes, no globals, no mutations. This makes the core logic testable in any environment.
- **Single Zustand store** — the full `GameState` lives flat in the store. Actions like `tick()` call into the engine and commit the result.
- **Game loop as a hook** — `useSnakeGameLoop` manages a `setInterval` that calls `tick()` at the current difficulty speed. The `useEffect` cleanup prevents stale intervals.
- **Input abstraction** — keyboard, swipe, and D-pad all call the same `setDirection()` store action. Adding a new input method requires zero engine changes.
- **Theme via CSS** — themes are purely CSS custom properties under `[data-theme]` selectors. The store only persists the choice; no component logic changes between themes.
- **FOUC prevention** — a `dangerouslySetInnerHTML` script in `<head>` reads `localStorage("snake-theme")` and sets `data-theme` before any React code runs.

---

## Accessibility

- All interactive elements carry `aria-label` attributes (D-pad buttons, theme selector, language toggle).
- Theme buttons use `aria-pressed` to communicate the active state.
- The game board is labelled with `aria-label="Snake game board"`.
- Disabled buttons have `cursor: not-allowed` and `disabled:pointer-events-none`.
- `prefers-reduced-motion` is detected via `useSyncExternalStore` and passed to every animated component, which conditionally disables `initial` / `animate` values.

---

## Contributing

1. Fork the repository.
2. Create a feature branch: `git checkout -b feat/my-feature`.
3. Commit your changes: `git commit -m "feat: add my feature"`.
4. Push to the branch: `git push origin feat/my-feature`.
5. Open a Pull Request.

**Checklist before submitting:**
- [ ] `npm run lint` passes.
- [ ] `npx tsc --noEmit` produces zero errors.
- [ ] `npm run build` completes successfully.
- [ ] Manual play-test on all three difficulty levels.

---

## License

[MIT](./LICENSE)

---

<p align="center">
  Built with Next.js, shadcn/ui, and ❤️
</p>
