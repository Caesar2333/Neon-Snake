import { motion } from "motion/react";
import { cn } from "@/lib/utils";

type GameCellProps = {
  kind: "empty" | "snake-head" | "snake" | "food";
  reducedMotion: boolean;
};

export function GameCell({ kind, reducedMotion }: GameCellProps) {
  const isSnake = kind === "snake" || kind === "snake-head";
  const isFood = kind === "food";

  return (
    <div className="relative aspect-square rounded-[5px] bg-[var(--_grid-bg)] shadow-[var(--_cell-border)]">
      {isSnake ? (
        <motion.div
          layout={!reducedMotion}
          className={cn(
            "absolute inset-[9%] rounded-md shadow-lg",
            kind === "snake-head"
              ? "bg-snake-head shadow-[0_0_6px_var(--_snake-head-shadow)] ring-2 ring-[var(--_snake-head-ring)]"
              : "bg-snake-body shadow-[0_0_4px_var(--_snake-body-shadow)]",
          )}
          transition={{ type: "spring", stiffness: 420, damping: 30 }}
        />
      ) : null}
      {isFood ? (
        <motion.div
          key="food"
          initial={reducedMotion ? false : { scale: 0.45, opacity: 0 }}
          animate={reducedMotion ? undefined : { scale: 1, opacity: 1 }}
          className="absolute inset-[20%] rounded-full bg-food shadow-[var(--_food-glow)] ring-4 ring-food/30"
          transition={{ type: "spring", stiffness: 520, damping: 18 }}
        />
      ) : null}
    </div>
  );
}
