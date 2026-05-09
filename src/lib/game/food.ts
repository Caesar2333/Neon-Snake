import { isPositionOnSnake } from "./collision";
import type { Position } from "./types";

export function generateFood(boardSize: number, snake: Position[]): Position {
  const openCells: Position[] = [];

  for (let y = 0; y < boardSize; y += 1) {
    for (let x = 0; x < boardSize; x += 1) {
      const candidate = { x, y };
      if (!isPositionOnSnake(candidate, snake)) {
        openCells.push(candidate);
      }
    }
  }

  if (openCells.length === 0) {
    return snake[0] ?? { x: 0, y: 0 };
  }

  return openCells[Math.floor(Math.random() * openCells.length)];
}
