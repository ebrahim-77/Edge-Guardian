import { useEffect, useRef, useState } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { Activity } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { liveTrafficSeed, liveTrafficRanges } from "@/data/dummyData";

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-border bg-popover/95 px-3 py-2 text-xs shadow-lg backdrop-blur">
      <p className="mb-1 font-medium text-foreground">{label}</p>
      {payload.map((p) => (
        <div key={p.dataKey} className="flex items-center gap-2">
          <span className="size-2 rounded-full" style={{ background: p.color }} />
          <span className="capitalize text-muted-foreground">{p.dataKey}</span>
          <span className="ml-auto font-medium text-foreground">{p.value.toLocaleString()}</span>
        </div>
      ))}
    </div>
  );
}

const MAX_POINTS = 30;

function nextPoint(prev, t) {
  const { incoming, outgoing } = liveTrafficRanges;
  const last = prev[prev.length - 1];
  return {
    t,
    incoming: Math.round(
      Math.max(incoming.min, Math.min(incoming.max,
        last.incoming + (Math.random() - 0.48) * 1200))
    ),
    outgoing: Math.round(
      Math.max(outgoing.min, Math.min(outgoing.max,
        last.outgoing + (Math.random() - 0.48) * 900))
    ),
  };
}

export default function LiveTrafficChart() {
  const [data, setData] = useState(liveTrafficSeed.slice(-MAX_POINTS));
  const tickRef = useRef(liveTrafficSeed.length);

  useEffect(() => {
    const id = setInterval(() => {
      setData((prev) => {
        const next = nextPoint(prev, tickRef.current++);
        const updated = [...prev, next];
        return updated.length > MAX_POINTS ? updated.slice(-MAX_POINTS) : updated;
      });
    }, 1200);
    return () => clearInterval(id);
  }, []);

  return (
    <Card className="bg-card/60 backdrop-blur-md">
      <CardHeader className="flex-row items-center justify-between">
        <div className="space-y-1">
          <CardTitle className="flex items-center gap-2 text-base">
            <Activity className="size-4 text-primary" />
            Live Traffic
          </CardTitle>
          <CardDescription>Packets/sec — incoming vs outgoing</CardDescription>
        </div>
        <span className="flex items-center gap-1.5 text-xs text-success">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-success" />
          </span>
          Live
        </span>
      </CardHeader>
      <CardContent>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
              <defs>
                <linearGradient id="lmIn" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-chart-1)" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="var(--color-chart-1)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="lmOut" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-chart-2)" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="var(--color-chart-2)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey="t" hide />
              <YAxis tickLine={false} axisLine={false} tick={{ fill: "var(--muted-foreground)", fontSize: 11 }} width={52} tickFormatter={(v) => v.toLocaleString()} />
              <Tooltip content={<ChartTooltip />} cursor={{ stroke: "var(--border)" }} isAnimationActive={false} />
              <Area isAnimationActive={false} type="monotone" dataKey="incoming" stroke="var(--color-chart-1)" strokeWidth={2} fill="url(#lmIn)" />
              <Area isAnimationActive={false} type="monotone" dataKey="outgoing" stroke="var(--color-chart-2)" strokeWidth={2} fill="url(#lmOut)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
