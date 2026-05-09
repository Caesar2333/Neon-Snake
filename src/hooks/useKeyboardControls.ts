"use client";

import { useEffect } from "react";
import type { Direction } from "@/lib/game/types";
import { useSnakeGameStore } from "@/store/snake-game-store";

const KEY_TO_DIRECTION: Record<string, Direction> = {
  ArrowUp: "up",
  w: "up",
  W: "up",
  ArrowDown: "down",
  s: "down",
  S: "down",
  ArrowLeft: "left",
  a: "left",
  A: "left",
  ArrowRight: "right",
  d: "right",
  D: "right",
};

export function useKeyboardControls() {
  const setDirection = useSnakeGameStore((state) => state.setDirection);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const direction = KEY_TO_DIRECTION[event.key];

      if (!direction) {
        return;
      }

      event.preventDefault();
      setDirection(direction);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [setDirection]);
}
