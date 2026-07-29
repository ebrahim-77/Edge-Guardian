import { motion } from "framer-motion";
import { Siren, Volume2, Bell, Clock } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { alarmStatus } from "@/data/dummyData";

function Row({ Icon, label, value, valueClass }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="flex items-center gap-2 text-muted-foreground">
        <Icon className="size-4" />
        {label}
      </span>
      <span className={cn("font-medium text-foreground", valueClass)}>{value}</span>
    </div>
  );
}

export default function AlarmStatus({ data = alarmStatus }) {
  const triggered = data.state === "triggered";
  return (
    <Card
      className={cn(
        "backdrop-blur-md transition-colors",
        triggered ? "border-destructive/40 bg-destructive/10" : "bg-card/60"
      )}
    >
      <CardHeader className="flex-row items-start justify-between space-y-0">
        <div className="space-y-1">
          <CardTitle className="flex items-center gap-2 text-base">
            <Siren className={cn("size-4", triggered ? "text-destructive" : "text-primary")} />
            Alarm Status
          </CardTitle>
          <CardDescription>Physical alert peripherals</CardDescription>
        </div>
        <motion.div
          animate={triggered ? { opacity: [1, 0.4, 1] } : { opacity: 1 }}
          transition={{ duration: 1.2, repeat: triggered ? Infinity : 0, ease: "easeInOut" }}
        >
          <Badge variant={triggered ? "danger" : "success"}>
            {triggered ? "Alarm Triggered" : "Alarm Ready"}
          </Badge>
        </motion.div>
      </CardHeader>
      <CardContent className="space-y-2.5">
        <Row Icon={Volume2} label="Speaker" value={data.speaker} valueClass="text-success" />
        <Row Icon={Bell} label="Buzzer" value={data.buzzer} valueClass="text-success" />
        <Row Icon={Clock} label="Last Trigger Time" value={data.lastTrigger} valueClass="font-mono tabular-nums" />
      </CardContent>
    </Card>
  );
}
