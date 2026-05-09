"use client";

import { useMemo } from "react";
import { GameCell } from "./GameCell";
import { isPositionOnSnake, positionsEqual } from "@/lib/game/collision";
import type { Position } from "@/lib/game/types";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useSwipeControls } from "@/hooks/useSwipeControls";
import { useSnakeGameStore } from "@/store/snake-game-store";

function getCellKind(position: Position, snake: Position[], food: Position) {
  if (positionsEqual(position, snake[0])) {
    return "snake-head" as const;
  }

  if (isPositionOnSnake(position, snake)) {
    return "snake" as const;
  }

  if (positionsEqual(position, food)) {
    return "food" as const;
  }

  return "empty" as const;
}

export function GameBoard() {
  const boardSize = useSnakeGameStore((state) => state.boardSize);
  const snake = useSnakeGameStore((state) => state.snake);
  const food = useSnakeGameStore((state) => state.food);
  const reducedMotion = useReducedMotion();
  const swipeHandlers = useSwipeControls();

  const cells = useMemo(
    () =>
      Array.from({ length: boardSize * boardSize }, (_, index) => ({
        x: index % boardSize,
        y: Math.floor(index / boardSize),
      })),
    [boardSize],
  );

  return (
    <div
      className="mx-auto w-full max-w-[min(92vw,610px)] touch-none rounded-xl bg-[var(--_board-bg)] p-2 shadow-board md:p-3"
      {...swipeHandlers}
      aria-label="Snake game board"
    >
      <div
        className="grid aspect-square gap-1"
        style={{ gridTemplateColumns: `repeat(${boardSize}, minmax(0, 1fr))` }}
      >
        {cells.map((cell) => (
          <GameCell
            key={`${cell.x}-${cell.y}`}
            kind={getCellKind(cell, snake, food)}
            reducedMotion={reducedMotion}
          />
        ))}
      </div>
    </div>
  );
}
