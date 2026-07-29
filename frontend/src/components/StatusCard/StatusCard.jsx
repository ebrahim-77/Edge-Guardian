import { motion } from "framer-motion";
import {
  ShieldCheck,
  ShieldAlert,
  ShieldBan,
  Cpu,
  Gauge,
  MemoryStick,
  Activity,
  Timer,
  BrainCircuit,
  TrendingUp,
  TrendingDown,
  Minus,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

// String -> icon component map so data stays serializable in dummyData.js
const iconMap = {
  "shield-check": ShieldCheck,
  "shield-alert": ShieldAlert,
  "shield-ban": ShieldBan,
  cpu: Cpu,
  gauge: Gauge,
  "memory-stick": MemoryStick,
  activity: Activity,
  timer: Timer,
  brain: BrainCircuit,
};

// status -> color classes
const statusStyles = {
  success: {
    icon: "text-success",
    iconBg: "bg-success/10 ring-success/30",
    glow: "before:bg-success/10",
  },
  warning: {
    icon: "text-warning",
    iconBg: "bg-warning/10 ring-warning/30",
    glow: "before:bg-warning/10",
  },
  danger: {
    icon: "text-destructive",
    iconBg: "bg-destructive/10 ring-destructive/30",
    glow: "before:bg-destructive/10",
  },
  info: {
    icon: "text-primary",
    iconBg: "bg-primary/10 ring-primary/30",
    glow: "before:bg-primary/10",
  },
};

const trendStyles = {
  up: { Icon: TrendingUp, className: "text-success" },
  down: { Icon: TrendingDown, className: "text-destructive" },
  flat: { Icon: Minus, className: "text-muted-foreground" },
};

export default function StatusCard({ title, value, icon, status = "info", trend }) {
  const Icon = iconMap[icon] ?? ShieldCheck;
  const styles = statusStyles[status] ?? statusStyles.info;
  const t = trend ? trendStyles[trend.direction] ?? trendStyles.flat : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      whileHover={{ y: -4 }}
    >
      <Card
        className={cn(
          "relative gap-0 overflow-hidden py-4 backdrop-blur-md transition-shadow duration-300",
          "bg-card/60 hover:shadow-lg hover:shadow-black/20",
          // soft colored glow in the corner
          "before:absolute before:-right-8 before:-top-8 before:size-24 before:rounded-full before:blur-2xl before:content-['']",
          styles.glow
        )}
      >
        <div className="relative flex items-start justify-between px-4">
          <div className="space-y-2">
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {title}
            </p>
            <p className="text-2xl font-semibold tracking-tight text-foreground">
              {value}
            </p>
            {trend && (
              <div className={cn("flex items-center gap-1 text-xs", t.className)}>
                <t.Icon className="size-3.5" />
                <span>{trend.value}</span>
              </div>
            )}
          </div>

          <div
            className={cn(
              "flex size-10 items-center justify-center rounded-lg ring-1",
              styles.iconBg
            )}
          >
            <Icon className={cn("size-5", styles.icon)} />
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
