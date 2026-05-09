import type { Difficulty } from "./types";

export const BOARD_SIZE = 18;
export const SCORE_PER_FOOD = 10;

export const DIFFICULTY_SPEED_MS: Record<Difficulty, number> = {
  easy: 190,
  normal: 135,
  hard: 90,
};

export const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  easy: "Easy",
  normal: "Normal",
  hard: "Hard",
};
