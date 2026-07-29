import { Menu, Bell, ShieldAlert, Wifi, Clock, Activity } from "lucide-react";
import { useClock } from "@/hooks/useClock";
import { gatewayIndicator } from "@/data/dummyData";

export default function Navbar({ onMenuClick }) {
  const now = useClock();
  const timeStr = now.toLocaleTimeString(undefined, { hour12: false });
  const online = gatewayIndicator.gateway === "Online";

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

      {/* Compact Gateway Status indicator */}
      <div className="hidden items-center gap-4 rounded-lg border border-border bg-card/60 px-3 py-1.5 sm:flex">
        <span className="flex items-center gap-1.5 text-xs font-medium">
          <span className="relative flex size-2">
            <span className={`absolute inline-flex size-full rounded-full ${online ? "animate-ping bg-success opacity-75" : ""}`} />
            <span className={`relative inline-flex size-2 rounded-full ${online ? "bg-success" : "bg-destructive"}`} />
          </span>
          <Wifi className={`size-3.5 ${online ? "text-success" : "text-destructive"}`} />
          <span className={online ? "text-success" : "text-destructive"}>
            Gateway {gatewayIndicator.gateway}
          </span>
        </span>
        <span className="hidden items-center gap-1.5 text-xs text-muted-foreground md:flex">
          <Clock className="size-3.5" />
          <span className="font-mono tabular-nums text-foreground">{timeStr}</span>
        </span>
        <span className="hidden items-center gap-1.5 text-xs text-muted-foreground lg:flex">
          <Activity className="size-3.5" />
          <span className="tabular-nums text-foreground">{gatewayIndicator.totalPacketsInspected}</span>
          <span>inspected</span>
        </span>
      </div>

      <div className="ml-auto flex items-center gap-2 sm:gap-3">
        {/* Threat level badge */}
        <div className="hidden items-center gap-2 rounded-full border border-warning/40 bg-warning/10 px-3 py-1.5 text-xs font-medium text-warning md:flex">
          <ShieldAlert className="size-3.5" />
          Threat Level: Elevated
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
