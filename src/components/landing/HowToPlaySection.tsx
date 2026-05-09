"use client";

import { ArrowUpRight, Keyboard, ShieldAlert, Utensils } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useTranslation } from "@/lib/i18n/useI18n";

const stepKeys = ["steer", "eat", "survive", "climb"] as const;
const stepIcons = [Keyboard, Utensils, ShieldAlert, ArrowUpRight];

export function HowToPlaySection() {
  const { t } = useTranslation();

  return (
    <section id="how-to-play">
      <Card className="rounded-2xl bg-card/55">
        <CardHeader className="gap-3 p-5 pb-3">
          <Badge variant="secondary" className="w-fit">{t("howToPlay.badge")}</Badge>
          <div className="space-y-2">
            <CardTitle className="text-2xl leading-tight text-balance">{t("howToPlay.title")}</CardTitle>
            <p className="text-sm leading-6 text-pretty text-muted-foreground">
              {t("howToPlay.subtitle")}
            </p>
          </div>
        </CardHeader>
        <CardContent className="grid gap-3 p-5 pt-0 sm:grid-cols-2 lg:grid-cols-4">
          {stepKeys.map((key, index) => {
            const Icon = stepIcons[index];
            return (
              <div
                key={key}
                className="rounded-xl bg-background/30 p-3 transition-[background-color,border-color,box-shadow,transform] duration-200 ease-out motion-reduce:transition-none motion-reduce:transform-none hover:-translate-y-1 hover:bg-background/45 hover:shadow-md active:scale-[0.98]"
              >
                <div className="flex items-center gap-3">
                  <div className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-primary/12 text-primary">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <CardTitle className="text-sm leading-5">{t(`howToPlay.steps.${index}.title`)}</CardTitle>
                    <p className="mt-1 text-xs leading-5 text-pretty text-muted-foreground">{t(`howToPlay.steps.${index}.desc`)}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>
    </section>
  );
}
