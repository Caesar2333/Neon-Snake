import { BOARD_SIZE, SCORE_PER_FOOD } from "./constants";
import { detectSelfCollision, positionsEqual } from "./collision";
import { resolveDirection } from "./direction";
import { generateFood } from "./food";
import type { Direction, Difficulty, GameState, Position } from "./types";

export function getNextHeadPosition(head: Position, direction: Direction, boardSize: number): Position {
  let x = head.x;
  let y = head.y;

  if (direction === "up") {
    y -= 1;
  } else if (direction === "down") {
    y += 1;
  } else if (direction === "left") {
    x -= 1;
  } else {
    x += 1;
  }

  return {
    x: ((x % boardSize) + boardSize) % boardSize,
    y: ((y % boardSize) + boardSize) % boardSize,
  };
}

export function checkFoodCollision(head: Position, food: Position) {
  return positionsEqual(head, food);
}

export function changeDirection(current: Direction, requested: Direction) {
  return resolveDirection(current, requested);
}

export function moveSnake(snake: Position[], direction: Direction, grow: boolean, boardSize: number) {
  const nextHead = getNextHeadPosition(snake[0], direction, boardSize);
  const nextSnake = [nextHead, ...snake];

  if (!grow) {
    nextSnake.pop();
  }

  return nextSnake;
}

export function createInitialGameState(
  difficulty: Difficulty = "normal",
  highScore = 0,
  boardSize = BOARD_SIZE,
): GameState {
  const center = Math.floor(boardSize / 2);
  const snake = [
    { x: center, y: center },
    { x: center - 1, y: center },
    { x: center - 2, y: center },
  ];

  return {
    status: "idle",
    snake,
    food: generateFood(boardSize, snake),
    direction: "right",
    nextDirection: "right",
    score: 0,
    highScore,
    difficulty,
    boardSize,
    lastAteFood: false,
  };
}

export function calculateNextState(state: GameState): GameState {
  if (state.status !== "running") {
    return state;
  }

  const direction = changeDirection(state.direction, state.nextDirection);
  const nextHead = getNextHeadPosition(state.snake[0], direction, state.boardSize);
  const willEatFood = checkFoodCollision(nextHead, state.food);
  const nextSnake = moveSnake(state.snake, direction, willEatFood, state.boardSize);
  const bodyForCollision = willEatFood ? state.snake : state.snake.slice(0, -1);
  const hitSelf = detectSelfCollision(nextHead, bodyForCollision);

  if (hitSelf) {
    return {
      ...state,
      status: "game-over",
      direction,
      nextDirection: direction,
      lastAteFood: false,
    };
  }

  const score = willEatFood ? state.score + SCORE_PER_FOOD : state.score;
  const highScore = Math.max(state.highScore, score);

  return {
    ...state,
    snake: nextSnake,
    food: willEatFood ? generateFood(state.boardSize, nextSnake) : state.food,
    direction,
    nextDirection: direction,
    score,
    highScore,
    lastAteFood: willEatFood,
  };
}
