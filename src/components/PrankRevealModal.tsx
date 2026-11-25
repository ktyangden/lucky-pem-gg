import { PartyPopper } from "lucide-react";
import prankPersonAsset from "@/assets/prank-person.jpeg.asset.json";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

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
      <DialogContent className="max-h-[92vh] max-w-md overflow-y-auto border-2 border-gold bg-card p-0 shadow-2xl">
        <div className="bg-hero px-6 py-4 text-center text-hero-foreground">
          <DialogHeader className="items-center text-center sm:text-center">
            <DialogTitle className="font-display text-2xl font-bold tracking-wide text-hero-gold sm:text-3xl">
              YOU GOT PRANKED!
            </DialogTitle>
            <DialogDescription className="text-sm text-hero-foreground/85">
              No Nu 15,000,000 today — look who actually won!
            </DialogDescription>
          </DialogHeader>
        </div>

        <div className="p-5">
          <div className="overflow-hidden rounded-xl border-2 border-gold/60 bg-muted shadow-md">
            <img
              src={prankPersonAsset.url}
              alt="Prank reward reveal"
              className="aspect-[3/4] max-h-[44vh] w-full object-cover object-top"
            />
          </div>

          <blockquote className="mt-4 rounded-xl border border-gold/45 bg-secondary/70 px-4 py-3.5 text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Words of Wisdom
            </p>
            <div className="mt-2 space-y-1 font-display text-base font-bold leading-snug text-primary sm:text-lg">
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