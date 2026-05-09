"use client";

import { useEffect } from "react";
import { DIFFICULTY_SPEED_MS } from "@/lib/game/constants";
import { useSnakeGameStore } from "@/store/snake-game-store";

export function useSnakeGameLoop() {
  const status = useSnakeGameStore((state) => state.status);
  const difficulty = useSnakeGameStore((state) => state.difficulty);
  const tick = useSnakeGameStore((state) => state.tick);

  useEffect(() => {
    if (status !== "running") {
      return;
    }

    const interval = window.setInterval(tick, DIFFICULTY_SPEED_MS[difficulty]);
    return () => window.clearInterval(interval);
  }, [difficulty, status, tick]);
}
