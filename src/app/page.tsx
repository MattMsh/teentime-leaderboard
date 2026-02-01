import { Leaderboard } from "@/components/Leaderboard";

const floatingEmojis = [
  { emoji: "⭐", top: "5%", left: "10%", delay: "0s", size: "1.5rem", mobileSize: "1rem" },
  { emoji: "🌟", top: "15%", left: "85%", delay: "0.5s", size: "2rem", mobileSize: "1.2rem" },
  { emoji: "✨", top: "25%", left: "5%", delay: "1s", size: "1.5rem", mobileSize: "1rem", hideOnMobile: true },
  { emoji: "💫", top: "10%", left: "50%", delay: "1.5s", size: "2rem", mobileSize: "1.2rem" },
  { emoji: "🎮", top: "80%", left: "15%", delay: "2s", size: "2rem", mobileSize: "1.2rem" },
  { emoji: "🏆", top: "70%", left: "90%", delay: "0.3s", size: "2rem", mobileSize: "1.2rem" },
  { emoji: "🎯", top: "85%", left: "80%", delay: "1.2s", size: "1.5rem", mobileSize: "1rem", hideOnMobile: true },
  { emoji: "🔥", top: "20%", left: "92%", delay: "0.8s", size: "1.5rem", mobileSize: "1rem" },
  { emoji: "💜", top: "60%", left: "5%", delay: "1.8s", size: "1.5rem", mobileSize: "1rem", hideOnMobile: true },
  { emoji: "🚀", top: "40%", left: "95%", delay: "0.2s", size: "1.5rem", mobileSize: "1rem" },
  { emoji: "💎", top: "90%", left: "50%", delay: "1.3s", size: "1.5rem", mobileSize: "1rem" },
  { emoji: "🌈", top: "35%", left: "8%", delay: "0.6s", size: "1.8rem", mobileSize: "1.2rem", hideOnMobile: true },
  { emoji: "⚡", top: "50%", left: "88%", delay: "1.7s", size: "1.5rem", mobileSize: "1rem", hideOnMobile: true },
  { emoji: "🎉", top: "75%", left: "25%", delay: "0.9s", size: "1.5rem", mobileSize: "1rem" },
  { emoji: "🎊", top: "45%", left: "3%", delay: "1.1s", size: "1.5rem", mobileSize: "1rem", hideOnMobile: true },
  { emoji: "💥", top: "8%", left: "75%", delay: "0.4s", size: "1.5rem", mobileSize: "1rem" },
];

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-3 py-6 sm:p-12 lg:p-24 relative overflow-hidden">
      {/* Floating emojis background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {floatingEmojis.map((item, i) => (
          <span
            key={i}
            className={`absolute animate-bounce opacity-50 sm:opacity-60 ${item.hideOnMobile ? "hidden sm:block" : ""}`}
            style={{
              top: item.top,
              left: item.left,
              animationDelay: item.delay,
              animationDuration: "3s",
            }}
          >
            <span className="text-[length:var(--mobile-size)] sm:text-[length:var(--desktop-size)]" style={{ "--mobile-size": item.mobileSize, "--desktop-size": item.size } as React.CSSProperties}>
              {item.emoji}
            </span>
          </span>
        ))}
      </div>

      <div className="mb-6 sm:mb-12 text-center relative z-10">
        <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent mb-1 sm:mb-2">
          Teen Time Лідерборд
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground">Топ учасників клубу</p>
      </div>
      <div className="relative z-10 w-full max-w-2xl">
        <Leaderboard />
      </div>
    </main>
  );
}
