"use client";

import { create } from "zustand";
import { calculateNextState, changeDirection, createInitialGameState } from "@/lib/game/engine";
import { readHighScore, writeHighScore } from "@/lib/game/storage";
import type { Difficulty, Direction, GameState, Theme } from "@/lib/game/types";

type SnakeGameStore = GameState & {
  theme: Theme;
  hydrateHighScore: () => void;
  hydrateTheme: () => void;
  startGame: () => void;
  pauseGame: () => void;
  resumeGame: () => void;
  restartGame: () => void;
  setDirection: (direction: Direction) => void;
  setDifficulty: (difficulty: Difficulty) => void;
  setTheme: (theme: Theme) => void;
  tick: () => void;
};

export const useSnakeGameStore = create<SnakeGameStore>((set, get) => ({
  ...createInitialGameState("normal", 0),
  theme: "neon",
  hydrateHighScore: () => {
    set({ highScore: readHighScore() });
  },
  hydrateTheme: () => {
    if (typeof window !== "undefined") {
      try {
        const saved = localStorage.getItem("snake-theme") as Theme | null;
        if (saved && ["neon", "apple", "cursor", "anthropic"].includes(saved)) {
          set({ theme: saved });
        }
      } catch {}
    }
  },
  startGame: () => {
    const { difficulty, highScore, status } = get();

    if (status === "paused") {
      set({ status: "running" });
      return;
    }

    set({
      ...createInitialGameState(difficulty, highScore),
      status: "running",
      theme: get().theme,
    });
  },
  pauseGame: () => {
    if (get().status === "running") {
      set({ status: "paused" });
    }
  },
  resumeGame: () => {
    if (get().status === "paused") {
      set({ status: "running" });
    }
  },
  restartGame: () => {
    const { difficulty, highScore, theme } = get();
    set({
      ...createInitialGameState(difficulty, highScore),
      status: "running",
      theme,
    });
  },
  setDirection: (direction) => {
    const state = get();
    set({ nextDirection: changeDirection(state.direction, direction) });
  },
  setDifficulty: (difficulty) => {
    const { highScore, status, theme } = get();

    if (status === "running" || status === "paused") {
      set({ difficulty });
      return;
    }

    set({
      ...createInitialGameState(difficulty, highScore),
      theme,
    });
  },
  setTheme: (theme) => {
    set({ theme });
    if (typeof window !== "undefined") {
      document.documentElement.setAttribute("data-theme", theme);
      try {
        localStorage.setItem("snake-theme", theme);
      } catch {}
    }
  },
  tick: () => {
    const currentHighScore = get().highScore;
    const nextState = calculateNextState(get());
    set(nextState);

    if (nextState.highScore > currentHighScore || nextState.status === "game-over") {
      writeHighScore(nextState.highScore);
    }
  },
}));
