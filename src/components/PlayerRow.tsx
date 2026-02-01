"use client";

import { MedalBadge } from "./MedalBadge";
import type { Player } from "@/lib/sheets";

interface PlayerRowProps {
  player: Player;
}

export function PlayerRow({ player }: PlayerRowProps) {
  const isTopThree = player.rank <= 3;

  const rankBgColors: Record<number, string> = {
    1: "bg-gradient-to-r from-[#FFD700]/20 to-transparent border-l-4 border-l-[#FFD700]",
    2: "bg-gradient-to-r from-[#C0C0C0]/20 to-transparent border-l-4 border-l-[#C0C0C0]",
    3: "bg-gradient-to-r from-[#CD7F32]/20 to-transparent border-l-4 border-l-[#CD7F32]",
  };

  return (
    <div
      className={`flex items-center justify-between p-2 sm:p-4 rounded-lg transition-all hover:bg-muted/50 ${
        isTopThree ? rankBgColors[player.rank] : "hover:bg-muted"
      }`}
    >
      <div className="flex items-center gap-2 sm:gap-4 min-w-0 flex-1">
        <div className="w-8 sm:w-12 flex-shrink-0 flex items-center justify-center">
          {isTopThree ? (
            <MedalBadge rank={player.rank} />
          ) : (
            <span className="text-sm sm:text-lg font-semibold text-muted-foreground">
              #{player.rank}
            </span>
          )}
        </div>
        <span className={`text-sm sm:text-lg truncate ${isTopThree ? "font-bold" : "font-medium"}`}>
          {player.name}
        </span>
      </div>
      <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0 ml-2">
        <span
          className={`text-base sm:text-xl font-bold ${
            isTopThree ? "text-primary" : "text-foreground"
          }`}
        >
          {player.score.toLocaleString()}
        </span>
        <span className="text-xs sm:text-sm text-muted-foreground hidden sm:inline">качечки</span>
        <span className="text-xs text-muted-foreground sm:hidden">🦆</span>
      </div>
    </div>
  );
}
