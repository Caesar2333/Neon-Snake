import type { Position } from "./types";

export function positionsEqual(a: Position, b: Position) {
  return a.x === b.x && a.y === b.y;
}

export function detectWallCollision(head: Position, boardSize: number) {
  return head.x < 0 || head.y < 0 || head.x >= boardSize || head.y >= boardSize;
}

export function detectSelfCollision(head: Position, snakeBody: Position[]) {
  return snakeBody.some((segment) => positionsEqual(head, segment));
}

export function isPositionOnSnake(position: Position, snake: Position[]) {
  return snake.some((segment) => positionsEqual(position, segment));
}
