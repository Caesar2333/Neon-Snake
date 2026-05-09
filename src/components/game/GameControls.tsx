"use client";

import { Pause, Play, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSnakeGameStore } from "@/store/snake-game-store";
import { useTranslation } from "@/lib/i18n/useI18n";
import { DifficultySelector } from "./DifficultySelector";

export function GameControls() {
  const { t } = useTranslation();
  const status = useSnakeGameStore((state) => state.status);
  const startGame = useSnakeGameStore((state) => state.startGame);
  const pauseGame = useSnakeGameStore((state) => state.pauseGame);
  const resumeGame = useSnakeGameStore((state) => state.resumeGame);
  const restartGame = useSnakeGameStore((state) => state.restartGame);

  const handlePrimary = status === "paused" ? resumeGame : status === "running" ? pauseGame : startGame;

  return (
    <div className="grid gap-3">
      <DifficultySelector />
      <div className="grid grid-cols-2 gap-3">
        <Button type="button" onClick={handlePrimary} size="lg" className="h-12">
          {status === "running" ? <Pause className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4" />}
          {status === "paused" ? t("game.resume") : status === "running" ? t("game.pause") : t("game.start")}
        </Button>
        <Button type="button" onClick={restartGame} variant="outline" size="lg" className="h-12 bg-background/30">
          <RotateCcw className="h-4 w-4" />
          {t("game.restart")}
        </Button>
      </div>
    </div>
  );
}
