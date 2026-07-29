import { motion } from "framer-motion";
import { ShieldBan, Ban, Lock, Gauge, Siren, Unplug } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { preventionActions } from "@/data/dummyData";

const kindConfig = {
  block: { Icon: Ban, text: "text-destructive", bg: "bg-destructive/10 ring-destructive/30" },
  quarantine: { Icon: Lock, text: "text-warning", bg: "bg-warning/10 ring-warning/30" },
  ratelimit: { Icon: Gauge, text: "text-primary", bg: "bg-primary/10 ring-primary/30" },
  alarm: { Icon: Siren, text: "text-destructive", bg: "bg-destructive/10 ring-destructive/30" },
  reset: { Icon: Unplug, text: "text-muted-foreground", bg: "bg-muted ring-border" },
};

export default function PreventionActions({ actions = preventionActions }) {
  return (
    <Card className="bg-card/60 backdrop-blur-md">
      <CardHeader className="space-y-1">
        <CardTitle className="flex items-center gap-2 text-base">
          <ShieldBan className="size-4 text-primary" />
          Prevention Actions
        </CardTitle>
        <CardDescription>Automated mitigation activity</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {actions.map((a, i) => {
            const cfg = kindConfig[a.kind] ?? kindConfig.reset;
            const { Icon } = cfg;
            return (
              <motion.div
                key={a.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.25, delay: i * 0.05 }}
                className="flex items-start gap-3 rounded-lg border border-border bg-background/40 p-3"
              >
                <div className={cn("flex size-8 shrink-0 items-center justify-center rounded-lg ring-1", cfg.bg)}>
                  <Icon className={cn("size-4", cfg.text)} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-foreground">{a.label}</p>
                  <p className="truncate text-xs text-muted-foreground">{a.detail}</p>
                </div>
                <span className="shrink-0 font-mono text-[11px] text-muted-foreground">{a.time}</span>
              </motion.div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
