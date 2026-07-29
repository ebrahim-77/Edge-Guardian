import { CheckCircle2, Clock } from "lucide-react";
import { useClock } from "@/hooks/useClock";
import { footerStatus } from "@/data/dummyData";
import { cn } from "@/lib/utils";

export default function FooterStatus({ items = footerStatus }) {
  const now = useClock();
  const timeStr = now.toLocaleTimeString(undefined, { hour12: false });

  return (
    <footer className="border-t border-border bg-background/80 px-4 py-3 backdrop-blur-md sm:px-6">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
        {items.map((s) => (
          <span key={s.label} className="flex items-center gap-1.5">
            <CheckCircle2
              className={cn("size-3.5", s.ok ? "text-success" : "text-destructive")}
            />
            <span className="text-muted-foreground">{s.label}:</span>
            <span className={cn("font-medium", s.ok ? "text-success" : "text-destructive")}>
              {s.value}
            </span>
          </span>
        ))}
        <span className="ml-auto flex items-center gap-1.5 text-muted-foreground">
          <Clock className="size-3.5" />
          <span>Last Update:</span>
          <span className="font-mono tabular-nums text-foreground">{timeStr}</span>
        </span>
      </div>
    </footer>
  );
}
