import { PartyPopper } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const RICKROLL_VIDEO_ID = "dQw4w9WgXcQ";

const WORDS_OF_WISDOM = [
  "Dha gachi mo life dhi",
  "Job thob ru problem dhu",
  "Ma thob ru problem dhu dha",
] as const;

interface PrankRevealModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onReplayConfetti: () => void;
}

export function PrankRevealModal({
  open,
  onOpenChange,
  onReplayConfetti,
}: PrankRevealModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92vh] max-w-lg overflow-y-auto border-2 border-gold bg-card p-0 shadow-2xl">
        <DialogHeader className="sr-only">
          <DialogTitle>Reward Reveal</DialogTitle>
          <DialogDescription>Your surprise reward</DialogDescription>
        </DialogHeader>

        <div className="p-5 pt-10">
          <div className="overflow-hidden rounded-xl border-2 border-gold/60 bg-black shadow-md">
            <div className="aspect-video w-full">
              <iframe
                title="Your surprise reward"
                src={`https://www.youtube-nocookie.com/embed/${RICKROLL_VIDEO_ID}?autoplay=1&rel=0&playsinline=1`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="h-full w-full"
              />
            </div>
          </div>

          <blockquote className="mt-4 rounded-xl border border-gold/45 bg-secondary/70 px-4 py-3.5 text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Words of Wisdom
            </p>
            <div className="mt-2 space-y-1 font-display text-base font-bold leading-snug text-hero-gold sm:text-lg">
              {WORDS_OF_WISDOM.map((line) => (
                <p key={line}>&ldquo;{line}&rdquo;</p>
              ))}
            </div>
          </blockquote>

          <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-center">
            <Button variant="gold" size="lg" onClick={onReplayConfetti} className="w-full sm:w-auto">
              <PartyPopper className="h-4 w-4" />
              More Confetti
            </Button>
            <Button variant="outline" size="lg" onClick={() => onOpenChange(false)} className="w-full sm:w-auto">
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
