"use client";

import { Gem, MousePointerClick, Palette, Zap } from "lucide-react";
import { useSnakeGameStore } from "@/store/snake-game-store";
import type { Theme } from "@/lib/game/types";

const themes: { id: Theme; icon: typeof Zap; label: string }[] = [
  { id: "neon", icon: Zap, label: "Neon" },
  { id: "apple", icon: Palette, label: "Apple" },
  { id: "cursor", icon: MousePointerClick, label: "Cursor" },
  { id: "anthropic", icon: Gem, label: "Anthropic" },
];

export function ThemeSelector() {
  const currentTheme = useSnakeGameStore((state) => state.theme);
  const setTheme = useSnakeGameStore((state) => state.setTheme);

  return (
    <div className="flex items-center gap-1">
      {themes.map(({ id, icon: Icon, label }) => (
        <button
          key={id}
          type="button"
          onClick={() => setTheme(id)}
          aria-label={label}
          aria-pressed={currentTheme === id}
          className="grid h-7 w-7 place-items-center rounded-md text-muted-foreground transition-[background-color,color,transform] duration-200 ease-out motion-reduce:transition-none motion-reduce:transform-none hover:bg-accent hover:text-accent-foreground active:scale-[0.96] aria-pressed:bg-primary/12 aria-pressed:text-primary"
        >
          <Icon className="h-3.5 w-3.5" />
        </button>
      ))}
    </div>
  );
}
