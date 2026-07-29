import { motion } from "framer-motion";
import { ShieldCheck, ShieldAlert, ShieldX, Clock, Ban, RefreshCw } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { threatStatus } from "@/data/dummyData";

const levelConfig = {
  protected: {
    Icon: ShieldCheck,
    text: "text-success",
    ring: "ring-success/40",
    iconBg: "bg-success/15",
    glow: "bg-success/25",
    border: "border-success/40",
    badge: "success",
    badgeLabel: "Protected",
  },
  elevated: {
    Icon: ShieldAlert,
    text: "text-warning",
    ring: "ring-warning/40",
    iconBg: "bg-warning/15",
    glow: "bg-warning/25",
    border: "border-warning/40",
    badge: "warning",
    badgeLabel: "Elevated",
  },
  critical: {
    Icon: ShieldX,
    text: "text-destructive",
    ring: "ring-destructive/40",
    iconBg: "bg-destructive/15",
    glow: "bg-destructive/30",
    border: "border-destructive/40",
    badge: "danger",
    badgeLabel: "Critical",
  },
};

function Metric({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-2.5">
      <div className="flex size-9 items-center justify-center rounded-lg bg-background/40 ring-1 ring-border">
        <Icon className="size-4 text-muted-foreground" />
      </div>
      <div className="leading-tight">
        <p className="text-sm font-semibold text-foreground">{value}</p>
        <p className="text-[11px] uppercase tracking-wider text-muted-foreground">{label}</p>
      </div>
    </div>
  );
}

export default function ThreatStatus({ data = threatStatus }) {
  const cfg = levelConfig[data.level] ?? levelConfig.protected;
  const { Icon } = cfg;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <Card className={cn("relative gap-5 overflow-hidden py-5 backdrop-blur-md", cfg.border, "bg-card/60")}>
        <motion.div
          aria-hidden
          className={cn("pointer-events-none absolute -left-10 -top-10 size-48 rounded-full blur-3xl", cfg.glow)}
          animate={{ opacity: [0.35, 0.7, 0.35] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="relative flex flex-col gap-5 px-5 lg:flex-row lg:items-center lg:justify-between">
          {/* status headline */}
          <div className="flex items-center gap-4">
            <div className={cn("flex size-12 items-center justify-center rounded-xl ring-1", cfg.iconBg, cfg.ring)}>
              <Icon className={cn("size-6", cfg.text)} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <p className={cn("text-lg font-semibold", cfg.text)}>{data.headline}</p>
                <Badge variant={cfg.badge}>Threat Level: {cfg.badgeLabel}</Badge>
              </div>
              <p className="mt-0.5 max-w-xl text-sm text-muted-foreground">{data.summary}</p>
            </div>
          </div>

          {/* key metrics */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:gap-6">
            <Metric icon={ShieldAlert} label="Active" value={data.activeThreats} />
            <Metric icon={Ban} label="Blocked 24h" value={data.blocked24h.toLocaleString()} />
            <Metric icon={Clock} label="Uptime" value={data.uptime} />
            <Metric icon={RefreshCw} label="Last Sync" value={data.lastSync} />
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
