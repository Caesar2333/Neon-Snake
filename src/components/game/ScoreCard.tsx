"use client";

import { motion } from "motion/react";
import { Card, CardContent } from "@/components/ui/card";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type ScoreCardProps = {
  label: string;
  value: number | string;
};

export function ScoreCard({ label, value }: ScoreCardProps) {
  const reducedMotion = useReducedMotion();

  return (
    <Card className="rounded-xl border-0 bg-background/35 shadow-[0_0_0_1px_rgba(255,255,255,0.08)]">
      <CardContent className="p-3 sm:p-4">
        <div className="text-[0.68rem] uppercase tracking-normal text-muted-foreground sm:text-xs">{label}</div>
        <motion.div
          key={value}
          initial={reducedMotion ? false : { scale: 0.96, opacity: 0.65 }}
          animate={reducedMotion ? undefined : { scale: 1, opacity: 1 }}
          transition={{ type: "spring", duration: 0.3, bounce: 0 }}
          className="mt-1 font-mono text-xl font-semibold text-foreground tabular-nums sm:text-2xl"
        >
          {value}
        </motion.div>
      </CardContent>
    </Card>
  );
}
