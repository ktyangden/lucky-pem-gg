import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, ShieldCheck, Sparkles, Trophy } from "lucide-react";
import heroLotusBg from "@/assets/hero-lotus-bg.png";
import { ConfettiBurst } from "@/components/ConfettiBurst";
import { PrankRevealModal } from "@/components/PrankRevealModal";
import { Button } from "@/components/ui/button";

const PRIZE_TIERS = [
  { rank: "1st Prize Jackpot", amount: "Nu 15,000,000", winners: "1 Winner", matched: true },
  { rank: "2nd Prize Jackpot", amount: "Nu 10,000,000", winners: "1 Winner", matched: false },
  { rank: "3rd Prize Jackpot", amount: "Nu 5,000,000", winners: "1 Winner", matched: false },
  { rank: "Consolation Prizes", amount: "Nu 100,000 each", winners: "200 Winners", matched: false },
] as const;

const POOL_FACTS = [
  { label: "Total Prize Pool", value: "Nu 50,000,000" },
  { label: "Pool Capacity", value: "50,000 Entries" },
  { label: "Ticket Fee", value: "Nu 1,000" },
  { label: "Commission", value: "0% (100% Paid Out)" },
] as const;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Lucky Pem — Official National Day Prize Draw" },
      {
        name: "description",
        content:
          "Congratulations! Your Lucky Pem National Day Pool A ticket is a verified winner. Claim your Nu 15,000,000 reward now.",
      },
      { property: "og:title", content: "Lucky Pem — Official National Day Prize Draw" },
      {
        property: "og:description",
        content:
          "Your Lucky Pem National Day Pool A ticket is a verified winner. Claim your reward via DK Bank.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function LotusMark() {
  return (
    <svg viewBox="0 0 36 36" fill="none" className="h-8 w-8 shrink-0" aria-hidden="true">
      <path
        d="M18 4C15.2 9.5 14 14.5 18 22C22 14.5 20.8 9.5 18 4Z"
        fill="currentColor"
        className="text-hero-gold"
      />
      <path
        d="M18 22C12 19 8.5 14 7 9C12 11 15.5 15 18 22Z"
        fill="currentColor"
        className="text-gold"
      />
      <path
        d="M18 22C24 19 27.5 14 29 9C24 11 20.5 15 18 22Z"
        fill="currentColor"
        className="text-gold"
      />
      <path
        d="M18 23.5C11.5 24 6.5 21 4 17C8.5 18.2 13.2 20 18 23.5Z"
        fill="currentColor"
        className="text-gold-deep"
      />
      <path
        d="M18 23.5C24.5 24 29.5 21 32 17C27.5 18.2 22.8 20 18 23.5Z"
        fill="currentColor"
        className="text-gold-deep"
      />
      <path
        d="M11 27.5C14 25.8 22 25.8 25 27.5C22.2 29.6 13.8 29.6 11 27.5Z"
        fill="currentColor"
        className="text-hero-gold"
      />
    </svg>
  );
}

function Index() {
  const [revealOpen, setRevealOpen] = useState(false);
  const [burstKey, setBurstKey] = useState(0);

  const handleClaimReward = () => {
    setBurstKey((prev) => prev + 1);
    setRevealOpen(true);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-gold/25 bg-hero/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2.5">
            <LotusMark />
            <div>
              <p className="font-display text-lg font-bold leading-none tracking-wider text-hero-gold">
                LUCKY PEM
              </p>
              <p className="mt-0.5 text-[11px] tracking-wide text-hero-foreground/75">
                118th National Day Draw
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-medium text-hero-foreground/85">
            <ShieldCheck className="h-4 w-4 text-hero-gold" />
            <span className="hidden sm:inline">DK Bank &amp; MyBhutanApp</span>
            <span className="sm:hidden">DK Bank</span>
          </div>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden bg-hero text-hero-foreground">
          <img
            src={heroLotusBg}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-90"
          />
          <div className="hero-scrim absolute inset-0" />

          <div className="relative mx-auto flex max-w-4xl flex-col items-center px-4 py-16 text-center sm:px-6 sm:py-24">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-hero-gold">
              118th National Day Official Draw • Pool A
            </p>

            <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight tracking-tight text-hero-foreground sm:text-6xl lg:text-7xl">
              You Won{" "}
              <span className="block text-hero-gold">Nu 15,000,000</span>
            </h1>

            <p className="mt-4 max-w-xl text-base text-hero-foreground/90 sm:text-lg">
              1st Prize Jackpot winner for Ticket{" "}
              <span className="font-semibold text-hero-gold">#LP-118-049271</span>. Your entry has
              been verified for direct disbursement through DK Bank.
            </p>

            <div className="mt-8 flex flex-col items-center gap-3">
              <Button
                variant="gold"
                size="lg"
                onClick={handleClaimReward}
                className="h-14 rounded-full px-10 text-base sm:text-lg"
              >
                <Sparkles className="h-5 w-5" />
                Claim Reward
              </Button>
              <p className="flex items-center gap-1.5 text-xs text-hero-foreground/80">
                <CheckCircle2 className="h-3.5 w-3.5 text-hero-gold" />
                Verified Winning Entry • One Person, One Ticket
              </p>
            </div>
          </div>
        </section>

        <section className="border-b border-border bg-secondary/55">
          <div className="mx-auto grid max-w-5xl grid-cols-2 gap-4 px-4 py-7 sm:grid-cols-4 sm:px-6">
            {POOL_FACTS.map((fact) => (
              <div key={fact.label} className="text-center">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  {fact.label}
                </p>
                <p className="mt-1 font-display text-lg font-bold text-primary sm:text-xl">
                  {fact.value}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
                Pool A Prize Distribution
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                100% of all Nu 1,000 entry fees are redistributed directly to National Day winners.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-success px-3 py-1 text-xs font-semibold text-success-foreground">
              <Trophy className="h-3.5 w-3.5" />
              Draw Completed
            </span>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {PRIZE_TIERS.map((tier) => (
              <div
                key={tier.rank}
                className={
                  tier.matched
                    ? "rounded-xl border-2 border-gold bg-card p-5 shadow-md"
                    : "rounded-xl border border-border bg-card p-5"
                }
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-muted-foreground">{tier.rank}</p>
                  {tier.matched ? (
                    <span className="rounded-full bg-primary px-2.5 py-0.5 text-xs font-semibold text-primary-foreground">
                      Your Ticket
                    </span>
                  ) : (
                    <span className="text-xs text-muted-foreground">{tier.winners}</span>
                  )}
                </div>
                <p className="mt-2 font-display text-2xl font-bold text-primary">{tier.amount}</p>
                {tier.matched && (
                  <p className="mt-1 text-xs font-medium text-success">
                    Ticket #LP-118-049271 • Ready to claim
                  </p>
                )}
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
            <div>
              <p className="font-semibold text-foreground">Ready to receive your jackpot?</p>
              <p className="text-sm text-muted-foreground">
                Disbursement is processed directly to your verified DK Bank account.
              </p>
            </div>
            <Button
              variant="gold"
              size="lg"
              onClick={handleClaimReward}
              className="w-full rounded-full px-8 sm:w-auto"
            >
              Claim Reward
            </Button>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-secondary/40 py-6 text-center text-xs text-muted-foreground">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          Lucky Pem • 118th National Day Crowdsourced Prize Draw • Financial Partner: DK Bank
        </div>
      </footer>

      <ConfettiBurst burstKey={burstKey} />
      <PrankRevealModal
        open={revealOpen}
        onOpenChange={setRevealOpen}
        onReplayConfetti={() => setBurstKey((prev) => prev + 1)}
      />
    </div>
  );
}
