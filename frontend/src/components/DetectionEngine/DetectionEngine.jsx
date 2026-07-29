import { motion } from "framer-motion";
import { BrainCircuit, Timer, Target, CalendarDays, Layers } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { detectionEngine } from "@/data/dummyData";

function Stat({ Icon, label, value }) {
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

export default function DetectionEngine({ data = detectionEngine }) {
  return (
    <Card className="bg-card/60 backdrop-blur-md">
      <CardHeader className="flex-row items-start justify-between space-y-0">
        <div className="space-y-1">
          <CardTitle className="flex items-center gap-2 text-base">
            <BrainCircuit className="size-4 text-primary" />
            Detection Engine
          </CardTitle>
          <CardDescription>On-device intrusion detection model</CardDescription>
        </div>
        <Badge variant="info">{data.model}</Badge>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* model + status + features */}
        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-lg border border-border bg-background/40 px-3 py-2">
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Model</p>
            <p className="text-sm font-semibold text-foreground">{data.model}</p>
          </div>
          <div className="rounded-lg border border-border bg-background/40 px-3 py-2">
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Status</p>
            <p className="text-sm font-semibold text-success">{data.status}</p>
          </div>
          <div className="rounded-lg border border-border bg-background/40 px-3 py-2">
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Features</p>
            <p className="text-sm font-semibold text-foreground tabular-nums">{data.featureCount}</p>
          </div>
        </div>

        {/* accuracy bar */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Detection Accuracy</span>
            <span className="font-medium tabular-nums text-foreground">{data.accuracy}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
            <motion.div
              className="h-full rounded-full bg-primary"
              initial={{ width: 0 }}
              animate={{ width: `${data.accuracy}%` }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
          </div>
        </div>

        {/* footer stats */}
        <div className="grid grid-cols-2 gap-3 border-t border-border pt-4">
          <Stat Icon={Timer} label="Inference Time" value={`${data.inferenceMs} ms`} />
          <Stat Icon={Layers} label="Feature Count" value={data.featureCount} />
          <Stat Icon={Target} label="Accuracy" value={`${data.accuracy}%`} />
          <Stat Icon={CalendarDays} label="Last Model Update" value={data.lastUpdate} />
        </div>
      </CardContent>
    </Card>
  );
}
