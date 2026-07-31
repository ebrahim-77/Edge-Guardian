import { Menu, Bell, CalendarClock } from "lucide-react";
import { useClock } from "@/hooks/useClock";

export default function Navbar({ onMenuClick }) {
  const now = useClock();
  const dateStr = now.toLocaleDateString(undefined, {
    weekday: "short", year: "numeric", month: "short", day: "numeric",
  });
  const timeStr = now.toLocaleTimeString(undefined, { hour12: false });

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-border bg-background/80 px-4 backdrop-blur-md sm:px-6">
      {/* Mobile menu button */}
      <button
        onClick={onMenuClick}
        className="rounded-md p-2 text-muted-foreground hover:bg-accent hover:text-foreground lg:hidden"
        aria-label="Open menu"
      >
        <Menu className="size-5" />
      </button>

      <div className="ml-auto flex items-center gap-2 sm:gap-3">
        {/* Date & Time */}
        <div className="flex items-center gap-2 rounded-lg border border-border bg-card/60 px-3 py-2 backdrop-blur-md">
          <CalendarClock className="size-4 text-primary" />
          <div className="leading-tight">
            <p className="text-sm font-medium text-foreground">{dateStr}</p>
            <p className="font-mono text-xs text-muted-foreground tabular-nums">{timeStr}</p>
          </div>
        </div>

        {/* Alerts */}
        <button
          className="relative rounded-md p-2 text-muted-foreground hover:bg-accent hover:text-foreground"
          aria-label="Alerts"
        >
          <Bell className="size-5" />
          <span className="absolute right-1.5 top-1.5 flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-destructive opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-destructive" />
          </span>
        </button>

        {/* Profile */}
        <button className="flex items-center gap-2 rounded-full border border-border bg-card/60 py-1 pl-1 pr-3 hover:bg-accent">
          <span className="flex size-7 items-center justify-center rounded-full bg-primary/20 text-xs font-semibold text-primary">
            AD
          </span>
          <span className="hidden text-sm font-medium text-foreground sm:block">
            Admin
          </span>
        </button>
      </div>
    </header>
  );
}
