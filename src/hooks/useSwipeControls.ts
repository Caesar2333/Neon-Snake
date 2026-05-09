"use client";

import { useCallback, useRef } from "react";
import type { TouchEvent } from "react";
import type { Direction } from "@/lib/game/types";
import { useSnakeGameStore } from "@/store/snake-game-store";

const MIN_SWIPE_DISTANCE = 24;

export function useSwipeControls() {
  const startPoint = useRef<{ x: number; y: number } | null>(null);
  const setDirection = useSnakeGameStore((state) => state.setDirection);

  const onTouchStart = useCallback((event: TouchEvent<HTMLElement>) => {
    const touch = event.touches[0];
    startPoint.current = { x: touch.clientX, y: touch.clientY };
  }, []);

  const onTouchEnd = useCallback(
    (event: TouchEvent<HTMLElement>) => {
      if (!startPoint.current) {
        return;
      }

      const touch = event.changedTouches[0];
      const deltaX = touch.clientX - startPoint.current.x;
      const deltaY = touch.clientY - startPoint.current.y;
      startPoint.current = null;

      if (Math.max(Math.abs(deltaX), Math.abs(deltaY)) < MIN_SWIPE_DISTANCE) {
        return;
      }

      const direction: Direction =
        Math.abs(deltaX) > Math.abs(deltaY)
          ? deltaX > 0
            ? "right"
            : "left"
          : deltaY > 0
            ? "down"
            : "up";

      setDirection(direction);
    },
    [setDirection],
  );

  return { onTouchStart, onTouchEnd };
}
