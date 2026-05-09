const HIGH_SCORE_KEY = "cyber-snake-high-score";

export function readHighScore() {
  if (typeof window === "undefined") {
    return 0;
  }

  const value = window.localStorage.getItem(HIGH_SCORE_KEY);
  const score = Number(value);
  return Number.isFinite(score) ? score : 0;
}

export function writeHighScore(score: number) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(HIGH_SCORE_KEY, String(score));
}
