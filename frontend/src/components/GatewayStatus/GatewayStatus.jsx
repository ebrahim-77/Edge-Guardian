import { Cpu, Thermometer, Gauge, MemoryStick, HardDrive, Clock } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { gatewayStatus } from "@/data/dummyData";

function Row({ Icon, label, value }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="flex items-center gap-2 text-muted-foreground">
        <Icon className="size-4" />
        {label}
      </span>
      <span className="font-medium tabular-nums text-foreground">{value}</span>
    </div>
  );
}

export default function GatewayStatus({ data = gatewayStatus }) {
  const online = data.gateway === "Online";
  return (
    <Card className="bg-card/60 backdrop-blur-md">
      <CardHeader className="flex-row items-start justify-between space-y-0">
        <div className="space-y-1">
          <CardTitle className="flex items-center gap-2 text-base">
            <Cpu className="size-4 text-primary" />
            Gateway Status
          </CardTitle>
          <CardDescription>{data.device}</CardDescription>
        </div>
        <Badge variant={online ? "success" : "danger"}>{data.gateway}</Badge>
      </CardHeader>
      <CardContent className="space-y-2.5">
        <Row Icon={Thermometer} label="CPU Temperature" value={data.cpuTemp} />
        <Row Icon={Gauge} label="CPU Usage" value={data.cpuUsage} />
        <Row Icon={MemoryStick} label="RAM Usage" value={data.ramUsage} />
        <Row Icon={HardDrive} label="Storage Usage" value={data.storageUsage} />
        <Row Icon={Clock} label="Uptime" value={data.uptime} />
      </CardContent>
    </Card>
  );
}
