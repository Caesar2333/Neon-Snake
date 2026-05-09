"use client";

import { Gamepad2, Play } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useSnakeGameStore } from "@/store/snake-game-store";
import { useTranslation } from "@/lib/i18n/useI18n";

export function HeroSection() {
  const { t } = useTranslation();
  const startGame = useSnakeGameStore((state) => state.startGame);
  const reducedMotion = useReducedMotion();

  const handleStart = () => {
    startGame();
    document.getElementById("play")?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  };

  return (
    <section className="relative overflow-hidden py-20 sm:py-28 lg:py-36">
      {/* Top glow */}
      <div className="pointer-events-none absolute inset-0" style={{ background: "var(--_hero-glow)" }} />
      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
        <Badge variant="outline" className="border-primary/25 bg-primary/10 text-primary">
          <Gamepad2 className="mr-2 h-3.5 w-3.5" />
          {t("hero.badge")}
        </Badge>
        <h1 className="mt-6 text-5xl font-semibold tracking-tight text-balance sm:text-6xl lg:text-7xl xl:text-8xl">
          {t("hero.title")}
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-pretty text-muted-foreground sm:text-lg sm:leading-8">
          {t("hero.subtitle")}
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button type="button" size="lg" onClick={handleStart} className="h-12 px-6 text-base">
            <Play className="ml-0.5 h-4 w-4" />
            {t("hero.startPlaying")}
          </Button>
          <Button
            type="button"
            size="lg"
            variant="outline"
            onClick={() => document.getElementById("how-to-play")?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" })}
            className="h-12 px-6 text-base"
          >
            {t("hero.howToPlay")}
          </Button>
        </div>
      </div>
    </section>
  );
}
