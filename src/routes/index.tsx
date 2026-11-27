import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowLeftRight,
  CheckCircle2,
  HelpCircle,
  Moon,
  Send,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { ConfettiBurst } from "@/components/ConfettiBurst";
import { PrankRevealModal } from "@/components/PrankRevealModal";
import { TicketButton, WarmupSidebar } from "@/components/WarmupSidebar";
import luckyPemMark from "@/assets/lucky-pem-mark.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Lucky Pem — Surprise Random Warm-Up Draw" },
      {
        name: "description",
        content:
          "Congratulations! You have won the Lucky Pem Surprise Random Warm-Up Draw picked from all registered DK accounts.",
      },
      { property: "og:title", content: "Lucky Pem — Surprise Random Warm-Up Draw" },
      {
        property: "og:description",
        content:
          "You have won a surprise random warm-up draw picked from all registered DK accounts. Claim your reward now.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function CloudDragonWatermark() {
  return (
    <svg
      viewBox="0 0 320 340"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute -right-6 top-6 h-[340px] w-[300px] text-foreground/[0.06]"
    >
      <path
        d="M270 30C235 28 214 50 222 76C230 100 264 95 268 74C244 74 236 58 250 48C268 35 304 52 302 90C300 132 254 146 218 134C182 122 174 84 198 62C168 62 146 88 156 122C166 154 206 168 242 162C280 156 306 184 294 220C282 254 236 266 202 246C174 230 170 194 194 180C160 182 138 214 152 248C166 282 214 298 256 286C286 278 308 298 304 326"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M140 54C116 54 102 74 112 94C122 114 150 110 152 92C132 92 126 78 138 70C152 62 178 76 174 104C170 132 136 144 110 132C86 120 82 92 98 76C74 82 58 106 68 134C78 162 114 176 148 170C180 164 204 188 194 218C184 246 144 256 116 238C92 222 92 194 114 184C84 188 66 216 78 246C92 278 136 292 176 280"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M236 116C252 106 276 112 280 128C262 126 250 134 244 146M212 206C230 198 256 206 260 222C242 218 230 226 222 238"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Index() {
  const [revealOpen, setRevealOpen] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(21 * 86400 + 4 * 3600 + 49 * 60 + 6);

  useEffect(() => {
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const days = Math.floor(secondsLeft / 86400);
  const hours = Math.floor((secondsLeft % 86400) / 3600);
  const minutes = Math.floor((secondsLeft % 3600) / 60);
  const seconds = secondsLeft % 60;
  const pad = (n: number) => String(n).padStart(2, "0");

  const handleClaimReward = () => {
    setBurstKey((prev) => prev + 1);
    setRevealOpen(true);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-border/60 bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-2.5">
            <img
              src={luckyPemMark.url}
              alt="Lucky Pem"
              width={36}
              height={36}
              loading="lazy"
              className="h-9 w-9 shrink-0 rounded-lg border border-gold/25 object-cover"
            />
            <div className="font-[family-name:var(--font-script)] text-lg leading-[1.05] text-gold">
              <span className="block">Lucky</span>
              <span className="block pl-2">Pem</span>
            </div>
          </div>

          <nav className="hidden items-center gap-7 text-sm font-medium text-foreground/85 md:flex">
            <span className="cursor-default transition-colors hover:text-gold">Verify</span>
            <span className="cursor-default transition-colors hover:text-gold">About</span>
            <span className="cursor-default transition-colors hover:text-gold">Contact Us</span>
          </nav>

          <div className="flex items-center gap-2 sm:gap-2.5">
            <div className="hidden items-center gap-2 rounded-full border border-border bg-card px-2.5 py-1 text-xs text-muted-foreground sm:flex">
              <Moon className="h-3.5 w-3.5" />
              <span className="h-3.5 w-px bg-border" />
              <ArrowLeftRight className="h-3 w-3" />
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gold text-[10px] font-bold text-gold-foreground">
                Nu
              </span>
            </div>

            <button
              type="button"
              onClick={handleClaimReward}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-telegram px-3.5 py-1.5 text-xs font-semibold text-telegram-foreground transition-opacity hover:opacity-90 sm:px-4 sm:text-sm"
            >
              <Send className="h-3.5 w-3.5" />
              Telegram
            </button>

            <button
              type="button"
              onClick={handleClaimReward}
              className="btn-gold-claim cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold sm:px-5 sm:text-sm"
            >
              Login
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        <div className="grid items-start gap-6 lg:grid-cols-[1fr_360px]">
          <section className="lucky-card-glow relative overflow-hidden rounded-2xl border border-border p-5 sm:p-8">
            <CloudDragonWatermark />

            <div className="relative">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold/85">
                  National Sweepstake • Surprise Warm-Up Draw
                </p>
                <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-3 py-1 text-xs font-medium text-gold">
                  <span className="h-2 w-2 rounded-full bg-success" />
                  368 people active
                </span>
              </div>

              <h1 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-foreground sm:text-4xl">
                You Won a Surprise Random Warm-Up Draw!
              </h1>

              <div className="mt-4 flex flex-wrap items-center gap-2.5 text-xs">
                <span className="font-semibold uppercase tracking-widest text-muted-foreground">
                  Surprise Prize
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary/80 px-3 py-1 text-muted-foreground">
                  <TrendingUp className="h-3.5 w-3.5 text-gold" />
                  Picked from all registered DK accounts
                </span>
              </div>

              <div className="mt-3 flex items-baseline gap-2.5 sm:gap-3">
                <span className="font-display text-2xl font-extrabold text-gold sm:text-4xl">
                  Nu.
                </span>
                <span className="prize-gold-3d font-display text-5xl font-black leading-none tracking-tight sm:text-7xl">
                  100,000
                </span>
              </div>

              <div className="winner-banner-glass mt-6 flex flex-col justify-between gap-4 rounded-xl border p-4 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-success" />
                  <div>
                    <p className="text-sm font-semibold text-success sm:text-base">
                      Surprise Random Warm-Up Winner Selected!
                    </p>
                    <p className="mt-0.5 text-xs text-foreground/85 sm:text-sm">
                      You have won a surprise random warm-up draw picked from all registered{" "}
                      <span className="font-semibold text-foreground">DK accounts</span>.
                    </p>
                  </div>
                </div>

                <TicketButton
                  label="Claim Reward"
                  highlighted
                  onClick={handleClaimReward}
                  className="w-full justify-between text-sm sm:w-auto"
                />
              </div>

              <div className="mt-6">
                <div className="flex items-center justify-between gap-2 text-xs sm:text-sm">
                  <p className="text-muted-foreground">
                    <span className="font-semibold text-foreground">2,036</span> of{" "}
                    <span className="font-semibold text-foreground">5,000</span> entered
                  </p>
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2 w-2 rounded-full bg-success" />
                    <span className="h-2 w-2 rounded-full bg-success" />
                    <span className="h-2 w-2 rounded-full bg-gold" />
                    <span className="h-2 w-2 rounded-full bg-border" />
                    <span className="h-2 w-2 rounded-full bg-border" />
                    <span className="h-2 w-2 rounded-full bg-border" />
                  </div>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-secondary">
                  <div className="h-full w-[41%] rounded-full bg-gold" />
                </div>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                  <p>
                    Main Draw now <span className="font-semibold text-gold">Nu. 820,600</span> 1st
                    prize · <span className="font-semibold text-foreground">62</span> winners
                  </p>
                  <p>
                    <span className="font-semibold text-foreground">2,964 more</span> → Nu. 2M 1st
                    prize
                  </p>
                </div>
              </div>

              <div className="mt-7">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  Main Draw Entries Close In
                </p>
                <div className="mt-2.5 grid grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] items-center rounded-xl border border-border bg-background/55 px-3 py-4 text-center sm:px-6 sm:py-5">
                  <div>
                    <p className="font-display text-2xl font-light tabular-nums text-foreground sm:text-4xl">
                      {pad(days)}
                    </p>
                    <p className="mt-1 text-[10px] tracking-[0.15em] text-muted-foreground">DAYS</p>
                  </div>
                  <span className="text-xl text-muted-foreground/60">:</span>
                  <div>
                    <p className="font-display text-2xl font-light tabular-nums text-foreground sm:text-4xl">
                      {pad(hours)}
                    </p>
                    <p className="mt-1 text-[10px] tracking-[0.15em] text-muted-foreground">
                      HOURS
                    </p>
                  </div>
                  <span className="text-xl text-muted-foreground/60">:</span>
                  <div>
                    <p className="font-display text-2xl font-light tabular-nums text-foreground sm:text-4xl">
                      {pad(minutes)}
                    </p>
                    <p className="mt-1 text-[10px] tracking-[0.15em] text-muted-foreground">
                      MINUTES
                    </p>
                  </div>
                  <span className="text-xl text-muted-foreground/60">:</span>
                  <div>
                    <p className="font-display text-2xl font-light tabular-nums text-foreground sm:text-4xl">
                      {pad(seconds)}
                    </p>
                    <p className="mt-1 text-[10px] tracking-[0.15em] text-muted-foreground">
                      SECONDS
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-border bg-background/50 p-4">
                  <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-gold-deep">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold-deep" />
                    Entries Close
                  </p>
                  <p className="mt-1.5 font-display text-base font-bold text-gold-deep">
                    Wed 16 Dec
                  </p>
                  <p className="text-xs text-muted-foreground">8:30 PM</p>
                </div>

                <div className="rounded-xl border border-border bg-background/50 p-4">
                  <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-gold">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                    National Day Draw
                  </p>
                  <p className="mt-1.5 font-display text-base font-bold text-gold">Thu 17 Dec</p>
                  <p className="text-xs text-muted-foreground">4:00 PM</p>
                </div>
              </div>
            </div>
          </section>

          <WarmupSidebar onClaimReward={handleClaimReward} />
        </div>
      </main>

      <button
        type="button"
        onClick={handleClaimReward}
        className="fixed bottom-4 right-4 z-30 inline-flex cursor-pointer items-center gap-2 rounded-full border border-border bg-card/95 px-3.5 py-2 text-xs font-semibold text-foreground shadow-lg backdrop-blur-sm transition-colors hover:border-gold/50"
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gold text-gold-foreground">
          <HelpCircle className="h-3.5 w-3.5" />
        </span>
        How it works
      </button>

      <div className="sr-only" aria-hidden="true">
        <Sparkles />
      </div>

      <ConfettiBurst burstKey={burstKey} />
      <PrankRevealModal
        open={revealOpen}
        onOpenChange={setRevealOpen}
        onReplayConfetti={() => setBurstKey((prev) => prev + 1)}
      />
    </div>
  );
}
