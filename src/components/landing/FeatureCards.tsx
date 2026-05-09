"use client";

import { motion } from "motion/react";
import { Gauge, Medal, Smartphone, Sparkles } from "lucide-react";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useTranslation } from "@/lib/i18n/useI18n";

const featureKeys = [
  { key: "fastRounds", icon: Gauge },
  { key: "localHighScore", icon: Medal },
  { key: "mobileFriendly", icon: Smartphone },
  { key: "smoothMotion", icon: Sparkles },
] as const;

export function FeatureCards() {
  const { t } = useTranslation();
  const reducedMotion = useReducedMotion();

  return (
    <motion.section
      initial={reducedMotion ? false : "hidden"}
      whileInView={reducedMotion ? undefined : "visible"}
      viewport={{ once: true, margin: "-80px" }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.08 } },
      }}
      className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
    >
      {featureKeys.map((feature) => {
        const Icon = feature.icon;
        return (
          <motion.div
            key={feature.key}
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            <Card className="h-full rounded-xl bg-card/60 transition-[background-color,border-color,box-shadow,transform] duration-200 ease-out motion-reduce:transition-none motion-reduce:transform-none hover:-translate-y-1 hover:border-primary/25 hover:bg-card/75 hover:shadow-md active:scale-[0.98]">
              <CardContent className="grid gap-3 p-4">
                <div className="grid h-9 w-9 place-items-center rounded-md bg-primary/12 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <CardTitle className="text-sm leading-5">{t(`features.${feature.key}.title`)}</CardTitle>
                  <p className="text-xs leading-5 text-pretty text-muted-foreground">{t(`features.${feature.key}.desc`)}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        );
      })}
    </motion.section>
  );
}
