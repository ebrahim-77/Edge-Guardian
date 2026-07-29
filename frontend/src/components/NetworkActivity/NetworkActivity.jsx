import { motion } from "framer-motion";
import { Network } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { protocolUsage, networkSummary } from "@/data/dummyData";

function SummaryPill({ label, value, valueClass }) {
  return (
    <div className="rounded-lg border border-border bg-background/40 px-3 py-2 text-center">
      <p className={`text-base font-semibold tabular-nums ${valueClass ?? "text-foreground"}`}>{value}</p>
      <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</p>
    </div>
  );
}

export default function NetworkActivity({ data = protocolUsage, summary = networkSummary }) {
  return (
    <Card className="bg-card/60 backdrop-blur-md">
      <CardHeader className="space-y-1">
        <CardTitle className="flex items-center gap-2 text-base">
          <Network className="size-4 text-primary" />
          Network Activity
        </CardTitle>
        <CardDescription>Protocol distribution</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3.5">
          {data.map((p, i) => (
            <div key={p.name} className="space-y-1.5">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-foreground">{p.name}</span>
                <span className="tabular-nums text-muted-foreground">{p.value}%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: p.color }}
                  initial={{ width: 0 }}
                  animate={{ width: `${p.value}%` }}
                  transition={{ duration: 0.7, delay: i * 0.08, ease: "easeOut" }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* packet summary */}
        <div className="grid grid-cols-2 gap-2 border-t border-border pt-4">
          <SummaryPill label="Benign Packets" value={summary.benignPackets} valueClass="text-success" />
          <SummaryPill label="Attack Packets" value={summary.attackPackets} valueClass="text-destructive" />
          <SummaryPill label="Blocked Packets" value={summary.blockedPackets} valueClass="text-warning" />
          <SummaryPill label="Quarantined Devices" value={summary.quarantinedDevices} />
        </div>
      </CardContent>
    </Card>
  );
}
