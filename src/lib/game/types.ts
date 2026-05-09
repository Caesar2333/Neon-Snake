export type Direction = "up" | "down" | "left" | "right";

export type GameStatus = "idle" | "running" | "paused" | "game-over";

export type Difficulty = "easy" | "normal" | "hard";

export type Theme = "neon" | "apple" | "cursor" | "anthropic";

export type Position = {
  x: number;
  y: number;
};

export type GameState = {
  status: GameStatus;
  snake: Position[];
  food: Position;
  direction: Direction;
  nextDirection: Direction;
  score: number;
  highScore: number;
  difficulty: Difficulty;
  boardSize: number;
  lastAteFood: boolean;
};
