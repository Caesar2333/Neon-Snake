"use client";

import { Badge } from "@/components/ui/badge";
import { useSnakeGameStore } from "@/store/snake-game-store";
import { useTranslation } from "@/lib/i18n/useI18n";
import { ScoreCard } from "./ScoreCard";

export function GameHud() {
  const { t } = useTranslation();
  const score = useSnakeGameStore((state) => state.score);
  const highScore = useSnakeGameStore((state) => state.highScore);
  const difficulty = useSnakeGameStore((state) => state.difficulty);
  const status = useSnakeGameStore((state) => state.status);

  return (
    <div className="grid grid-cols-3 gap-2 sm:gap-3">
      <ScoreCard label={t("game.score")} value={score} />
      <ScoreCard label={t("game.best")} value={highScore} />
      <div className="rounded-xl bg-background/35 p-3 shadow-[0_0_0_1px_rgba(255,255,255,0.08)] sm:p-4">
        <div className="text-[0.68rem] uppercase tracking-normal text-muted-foreground sm:text-xs">{t("game.mode")}</div>
        <div className="mt-2 flex flex-wrap items-center gap-1.5">
          <Badge className="px-2 py-0.5">{t("game.difficulty." + difficulty)}</Badge>
          <Badge variant="outline" className="px-2 py-0.5 capitalize">
            {status.replace("-", " ")}
          </Badge>
        </div>
      </div>
    </div>
  );
}
