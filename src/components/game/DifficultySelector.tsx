"use client";

import { motion } from "motion/react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DIFFICULTY_LABELS } from "@/lib/game/constants";
import type { Difficulty } from "@/lib/game/types";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useSnakeGameStore } from "@/store/snake-game-store";

const difficulties: Difficulty[] = ["easy", "normal", "hard"];

export function DifficultySelector() {
  const difficulty = useSnakeGameStore((state) => state.difficulty);
  const setDifficulty = useSnakeGameStore((state) => state.setDifficulty);
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={reducedMotion ? false : { y: 8, opacity: 0 }}
      animate={reducedMotion ? undefined : { y: 0, opacity: 1 }}
    >
      <Tabs value={difficulty} onValueChange={(value) => setDifficulty(value as Difficulty)}>
        <TabsList className="grid h-11 w-full grid-cols-3 rounded-xl bg-background/35 p-1 shadow-[0_0_0_1px_var(--_border)]">
          {difficulties.map((item) => (
            <TabsTrigger
              key={item}
              value={item}
              className="rounded-lg data-[state=active]:bg-primary/12 data-[state=active]:text-primary data-[state=active]:shadow-[0_0_0_1px_var(--_ring)]"
            >
              {DIFFICULTY_LABELS[item]}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
    </motion.div>
  );
}
