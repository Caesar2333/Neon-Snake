"use client";

import { AnimatePresence, motion } from "motion/react";
import { Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useSnakeGameStore } from "@/store/snake-game-store";
import { useTranslation } from "@/lib/i18n/useI18n";

export function GameOverlay() {
  const { t } = useTranslation();
  const status = useSnakeGameStore((state) => state.status);
  const score = useSnakeGameStore((state) => state.score);
  const highScore = useSnakeGameStore((state) => state.highScore);
  const restartGame = useSnakeGameStore((state) => state.restartGame);
  const reducedMotion = useReducedMotion();

  return (
    <AnimatePresence>
      {status === "game-over" ? (
        <motion.div
          className="absolute inset-0 z-10 grid place-items-center rounded-lg bg-black/70 p-6 backdrop-blur-sm"
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={reducedMotion ? undefined : { opacity: 1 }}
          exit={reducedMotion ? undefined : { opacity: 0, y: 4 }}
        >
          <motion.div
            initial={reducedMotion ? false : { y: 18, scale: 0.96 }}
            animate={reducedMotion ? undefined : { y: 0, scale: 1 }}
            exit={reducedMotion ? undefined : { y: 10, scale: 0.98 }}
          >
            <Card className="w-full max-w-sm border-primary/25 bg-card/95 text-center shadow-card">
              <CardContent className="p-6">
                <div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-full bg-primary text-primary-foreground">
                  <Trophy className="h-6 w-6" />
                </div>
                <h2 className="text-2xl font-semibold">{t("game.gameOver")}</h2>
                <p className="mt-2 text-sm text-muted-foreground tabular-nums">
                  {t("game.scoreBest", { score, highScore })}
                </p>
                <Button type="button" className="mt-6 w-full" onClick={restartGame}>
                  {t("game.playAgain")}
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
