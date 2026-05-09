import type { Direction } from "./types";

const OPPOSITES: Record<Direction, Direction> = {
  up: "down",
  down: "up",
  left: "right",
  right: "left",
};

export function isOppositeDirection(current: Direction, next: Direction) {
  return OPPOSITES[current] === next;
}

export function resolveDirection(current: Direction, requested: Direction) {
  return isOppositeDirection(current, requested) ? current : requested;
}
