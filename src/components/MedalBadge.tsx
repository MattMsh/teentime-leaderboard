"use client";

interface MedalBadgeProps {
  rank: number;
}

export function MedalBadge({ rank }: MedalBadgeProps) {
  if (rank > 3) return null;

  const medals: Record<number, { emoji: string; color: string; label: string }> = {
    1: { emoji: "🥇", color: "text-[#FFD700]", label: "Gold" },
    2: { emoji: "🥈", color: "text-[#C0C0C0]", label: "Silver" },
    3: { emoji: "🥉", color: "text-[#CD7F32]", label: "Bronze" },
  };

  const medal = medals[rank];

  return (
    <span
      className={`text-xl sm:text-2xl ${medal.color}`}
      role="img"
      aria-label={medal.label}
    >
      {medal.emoji}
    </span>
  );
}
