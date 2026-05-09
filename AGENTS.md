# AGENTS.md

## Snake Game Project Structure Rules

This project is a modern Snake game website. The game must be implemented with clear separation between game logic, state management, UI components, and animation.

### Structure Rules

- Keep game logic in `src/lib/game`.
- Keep shared game state in `src/store/snake-game-store.ts`.
- Keep game-specific React components in `src/components/game`.
- Keep landing page sections in `src/components/landing`.
- Keep reusable hooks in `src/hooks`.
- Do not place core game rules directly inside `page.tsx` or large React components.
- `app/page.tsx` should mainly compose the page.

### Game Logic Rules

- Game engine functions must be pure TypeScript where possible.
- Snake movement, collision, food generation, score updates, and direction validation should be testable without React.
- Food must never spawn on the snake body.
- Prevent direct 180-degree reversal.
- Game loop must not create duplicate intervals.
- Game Over must stop movement.

### UI Rules

- Use shadcn/ui for cards, buttons, badges, dialogs, tabs, and tooltips.
- Use Tailwind for layout, spacing, colors, grid, hover, active, focus, and selected states.
- Use Motion for React for overlay, score pop, food pop, page entrance, and stagger effects.
- Anime.js is optional and only allowed for isolated cinematic effects.
- The website must be responsive and playable on desktop and mobile.

### Required Features

- Start, pause, resume, restart.
- Keyboard control with Arrow keys and WASD.
- Mobile control with directional buttons.
- Score and high score.
- Difficulty selector.
- Game Over overlay.
- LocalStorage high score.
- How-to-play section.

## Project Identity

This project is a modern frontend application built with:

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- Motion for React
- Zustand

Optional tools:

- Anime.js for special visual effects only
- lucide-react for icons
- React Hook Form + Zod for forms and validation when the project includes complex forms

### Layered Architecture for UI/Animation

| Layer                 | Responsibility                                               |
| --------------------- | ------------------------------------------------------------ |
| shadcn/ui MCP + skill | Component structure, accessiblity, best practices, component registry lookup |
| Tailwind              | Styling, layout, simple interactive states (hover/focus/active/selected) |
| Motion MCP            | React component-level animations, layout transitions, spring, stagger, drag, state-driven animation |
| Anime.js              | Complex visual effects, timeline animations, SVG/path animation, text/number effects, choreographed sequences |
| Rules / Project Skill | Define project style, animation boundaries, technology choices, and coding standards |

------

## Core Principles

Prioritize readable, maintainable, AI-friendly code.

* Prefer using Tailwind, shadcn/ui, Motion, and Anime.js for styling and animations. Minimize or avoid writing custom CSS. The goal of introducing this tech stack is to reduce the need for manual CSS and maintain consistency.

- Use MCPs and Skills to provide AI assistants with access to official documentation and best practices.
- Before adopting a new UI or animation library, first inspect the current architecture.
- Prefer small, focused components, clear file names, and type-safe props and state.
- Prefer Tailwind for styling, shadcn/ui for components, Motion for React for state-driven animation, Anime.js only for cinematic/complex effects.
- Avoid unnecessary dependencies, over-engineered abstractions, or large monolithic components.

------

## Project UI Rules / Skill Guidelines

1. shadcn/ui
   - Always prefer shadcn/ui primitives (Button, Card, Dialog, Dropdown, Tabs, Sheet, Form, Input, Select, Tooltip, Badge).
   - Do not rebuild existing primitives; extend carefully.
   - Use MCP + Skills to let AI find components and correct usage.
2. Tailwind CSS
   - Use for layout, styling, and simple interaction feedback: hover, focus, active, selected.
   - Avoid large new custom CSS blocks unless necessary.
   - Use `cn()` helper for complex conditional class composition.
3. Motion for React
   - Use for React state-driven component-level animations: enter/exit, layout transitions, stagger, drag, spring effects.
   - Check CSS `transform` conflicts before wrapping in `motion.*`.
   - Avoid animating elements whose position already depends on CSS `transform`.
4. Anime.js
   - Only for isolated cinematic effects, SVG/path animation, timeline-based sequences, text/number reveal, complex visual choreography.
   - Do not use Anime.js for ordinary UI interactions (buttons, dropdowns, modals, cards).
   - Ensure proper cleanup using `anime.remove(targets)` or equivalent.
   - Avoid having Motion and Anime.js control the same element property at the same time.
5. Rules / Project Skill
   - Define project style, animation boundaries, technology choices, coding standards, and AI guidance.
   - All animation must respect `prefers-reduced-motion`.
   - Animations should have hand-feel: hover → lift, active → press, selected → pop, but not overdone.
   - Validate all visual changes in-browser (desktop and mobile), not just via build/HTTP checks.

------

## Framework Rules

- Prefer Server Components. Use Client Components only when needed for state, Motion, Anime.js effects, event handlers, Zustand stores, or browser APIs.
- Add `"use client"` only where necessary.
- Keep server data fetching and layout composition in Server Components.

------

## Existing Code First Rule

- Inspect ownership of content, state, UI primitives, sections, and styles before changing anything.
- Map global CSS, Tailwind classes, and shadcn/ui components.
- Preserve layout-critical CSS and complex pseudo-elements unless a migration plan exists.
- Write a migration plan for non-trivial changes, identifying what stays, what changes, and how validation will occur.

------

## Animation Strategy

**Three-layered approach:**

1. **Tailwind transitions** – small interactive states.
2. **Motion** – React component-level animations.
3. **Anime.js** – cinematic / visual-effect sequences only.

**Technology selection table for AI guidance:**

| Scenario                                                     | Technology |
| ------------------------------------------------------------ | ---------- |
| Simple hover/focus/active/selected                           | Tailwind   |
| Component enter/exit, modal, card selection, layout, list stagger, React state-driven | Motion     |
| SVG/path animation, timeline, text/number reveal, particle effects, choreographed sequences | Anime.js   |
| Avoid conflicts: do not let Motion and Anime.js control the same property on the same element | Skill rule |

------

## Zustand Rules

- Use for client-side shared state (selected items, filters, sidebar state, editor state, multi-step UI).
- Avoid for purely local state; prefer small stores with explicit actions.

------

## Forms & Icons

- Use React Hook Form + Zod for complex form validation.
- Use lucide-react icons consistently.

------

## Quality & Migration Checklist

- Validate TypeScript types, component size, client component usage, hover/active/focus states, animation subtlety, layout across devices, dependency cleanliness.
- For reference images/screenshots, treat them as a layout contract.
- Before migration, run baseline screenshots, identify high-risk elements, plan incremental changes, and validate visually.
