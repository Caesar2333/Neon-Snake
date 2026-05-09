"use client";

import type { ReactNode } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import type { Direction } from "@/lib/game/types";
import { useSnakeGameStore } from "@/store/snake-game-store";
import { useTranslation } from "@/lib/i18n/useI18n";

const controls: Array<{ direction: Direction; labelKey: string; icon: ReactNode; className: string }> = [
  { direction: "up", labelKey: "controls.moveUp", icon: <ArrowUp className="h-6 w-6" />, className: "col-start-2" },
  { direction: "left", labelKey: "controls.moveLeft", icon: <ArrowLeft className="h-6 w-6" />, className: "col-start-1 row-start-2" },
  { direction: "right", labelKey: "controls.moveRight", icon: <ArrowRight className="h-6 w-6" />, className: "col-start-3 row-start-2" },
  { direction: "down", labelKey: "controls.moveDown", icon: <ArrowDown className="h-6 w-6" />, className: "col-start-2 row-start-3" },
];

export function MobileDpad() {
  const { t } = useTranslation();
  const setDirection = useSnakeGameStore((state) => state.setDirection);

  return (
    <div className="mx-auto grid w-52 grid-cols-3 grid-rows-3 gap-2 sm:hidden">
      {controls.map((control) => (
        <Tooltip key={control.direction}>
          <TooltipTrigger asChild>
            <Button
              type="button"
              size="icon"
              variant="secondary"
              aria-label={t(control.labelKey)}
              className={`h-16 w-16 rounded-lg ${control.className}`}
              onClick={() => setDirection(control.direction)}
            >
              {control.icon}
            </Button>
          </TooltipTrigger>
          <TooltipContent>{t(control.labelKey)}</TooltipContent>
        </Tooltip>
      ))}
    </div>
  );
}
