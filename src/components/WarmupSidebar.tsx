import { Calendar, Clock, ChevronsRight, Ticket, TrendingUp } from "lucide-react";

const UPCOMING_DRAWS = [
  {
    day: "1",
    label: "Warm-up #1",
    badge: "NEXT",
    prize: "Nu. 93,150",
    prizeNote: "1st prize now",
    growing: true,
    sub: "2,322 entered · bigger with every entry",
  },
  {
    day: "2",
    label: "Warm-up #2",
    prize: "Nu. 59,150",
    prizeNote: "1st prize now",
    growing: true,
    sub: "1,462 entered · bigger with every entry",
  },
  {
    day: "3",
    label: "Warm-up #3",
    prize: "Nu. 49,450",
    prizeNote: "1st prize now",
    growing: true,
    sub: "1,206 entered · bigger with every entry",
  },
  {
    day: "4",
    label: "Warm-up #4",
    prize: "Nu. 80,000",
    prizeNote: "1st prize at 2,000 people",
    growing: false,
    progress: { current: 1053, max: 2000 },
  },
] as const;

export function TicketButton({
  label,
  highlighted = false,
  onClick,
  className = "",
}: {
  label: string;
  highlighted?: boolean;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group relative inline-flex shrink-0 cursor-pointer items-center overflow-hidden rounded-lg font-display text-xs font-extrabold uppercase tracking-wider transition-all duration-150 ${
        highlighted
          ? "btn-gold-claim border border-hero-gold/60"
          : "border border-gold/25 bg-gold/10 text-gold hover:border-gold/50 hover:bg-gold/20"
      } ${className}`}
    >
      <span className="px-3.5 py-2">{label}</span>
      <span
        className={`flex items-center self-stretch border-l border-dashed px-2 ${
          highlighted ? "border-gold-foreground/30" : "border-gold/30"
        }`}
      >
        <ChevronsRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
      </span>
    </button>
  );
}

export function WarmupSidebar({ onClaimReward }: { onClaimReward: () => void }) {
  return (
    <aside className="flex flex-col rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-display text-lg font-bold text-foreground">Warm-up draws</h2>
        <span className="rounded-full border border-border bg-secondary px-2.5 py-0.5 text-xs text-muted-foreground">
          10 draws
        </span>
      </div>

      <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <Calendar className="h-3.5 w-3.5 text-gold" />
          1–10 December
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Ticket className="h-3.5 w-3.5 text-gold" />
          Nu. 100 per draw
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5 text-gold" />
          Closes 6:00 PM
        </span>
      </div>

      <div className="mt-4 space-y-3">
        <div className="warmup-highlight-card rounded-xl border p-3.5">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="w-8 shrink-0 text-center leading-none">
                <p className="font-display text-xl font-bold text-gold">★</p>
                <p className="mt-1 text-[10px] font-semibold uppercase text-gold/80">DK</p>
              </div>
              <div>
                <span className="inline-block rounded-full bg-gold px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-gold-foreground">
                  Winner
                </span>
                <p className="mt-1 text-sm font-semibold text-foreground">Surprise Warm-Up</p>
              </div>
            </div>
            <TicketButton label="Claim" highlighted onClick={onClaimReward} />
          </div>
          <p className="mt-2.5 text-xs text-muted-foreground">
            <span className="font-semibold text-foreground">Nu. 100,000</span>{" "}
            <span className="text-gold">random DK account draw</span>
          </p>
          <p className="mt-1 flex items-center gap-1 text-[11px] text-success">
            <TrendingUp className="h-3 w-3" />
            Picked from all registered DK accounts
          </p>
        </div>

        {UPCOMING_DRAWS.map((draw) => (
          <div key={draw.label} className="border-t border-border/70 pt-3">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="w-8 shrink-0 text-center leading-none">
                  <p className="font-display text-xl font-medium text-foreground">{draw.day}</p>
                  <p className="mt-1 text-[10px] uppercase tracking-wider text-muted-foreground">
                    DEC
                  </p>
                </div>
                <div>
                  {"badge" in draw && draw.badge && (
                    <span className="mb-0.5 inline-block rounded-full bg-gold/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-gold">
                      {draw.badge}
                    </span>
                  )}
                  <p className="text-sm font-semibold text-foreground">{draw.label}</p>
                </div>
              </div>
              <TicketButton label="Enter" onClick={onClaimReward} />
            </div>

            <p className="mt-2 text-xs text-muted-foreground">
              <span className="font-semibold text-foreground">{draw.prize}</span> {draw.prizeNote}{" "}
              {draw.growing && <span className="font-medium text-gold">and growing</span>}
            </p>

            {"sub" in draw && draw.sub && (
              <p className="mt-1 flex items-center gap-1 text-[11px] text-muted-foreground">
                <TrendingUp className="h-3 w-3 text-gold" />
                {draw.sub}
              </p>
            )}

            {"progress" in draw && draw.progress && (
              <div className="mt-2 flex items-center gap-3">
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-secondary">
                  <div className="h-full w-[53%] rounded-full bg-gold" />
                </div>
                <span className="text-[11px] tabular-nums text-muted-foreground">
                  1,053 / 2,000
                </span>
              </div>
            )}
          </div>
        ))}
      </div>
    </aside>
  );
}