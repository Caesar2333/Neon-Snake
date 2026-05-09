"use client";

import { useEffect } from "react";
import { motion } from "motion/react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ThemeSelector } from "@/components/ui/ThemeSelector";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { useKeyboardControls } from "@/hooks/useKeyboardControls";
import { useSnakeGameLoop } from "@/hooks/useSnakeGameLoop";
import { useSnakeGameStore } from "@/store/snake-game-store";
import { useTranslation, useLocaleHydration } from "@/lib/i18n/useI18n";
import { GameBoard } from "./GameBoard";
import { GameControls } from "./GameControls";
import { GameHud } from "./GameHud";
import { GameOverlay } from "./GameOverlay";
import { MobileDpad } from "./MobileDpad";

export function SnakeGameShell() {
  const { t } = useTranslation();
  const hydrateHighScore = useSnakeGameStore((state) => state.hydrateHighScore);
  const hydrateTheme = useSnakeGameStore((state) => state.hydrateTheme);
  useSnakeGameLoop();
  useKeyboardControls();
  useLocaleHydration();

  useEffect(() => {
    hydrateHighScore();
    hydrateTheme();
  }, [hydrateHighScore, hydrateTheme]);

  return (
    <motion.section
      id="play"
      initial={false}
      className="grid scroll-mt-4 gap-4"
    >
      <Card className="overflow-hidden rounded-2xl border-primary/15 bg-card/85 shadow-card">
        <CardHeader className="p-4 pb-3 sm:p-5 sm:pb-3">
          <CardTitle className="flex items-center justify-between gap-3 text-lg sm:text-xl">
            <span>{t("game.arcadeBoard")}</span>
            <div className="flex items-center gap-2">
              <ThemeSelector />
              <span className="h-4 w-px bg-border" />
              <LanguageToggle />
              <span className="h-4 w-px bg-border" />
              <span className="rounded-full bg-primary/10 px-3 py-1 font-mono text-xs text-primary tabular-nums">{t("game.boardSize")}</span>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 p-4 pt-0 sm:p-5 sm:pt-0">
          <GameHud />
          <div className="relative">
            <GameBoard />
            <GameOverlay />
          </div>
          <GameControls />
          <MobileDpad />
        </CardContent>
      </Card>
    </motion.section>
  );
}
