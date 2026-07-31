import { motion } from "framer-motion";

import StatusCard from "@/components/StatusCard/StatusCard";
import LiveTrafficChart from "@/components/Charts/LiveTrafficChart";
import DeviceCard from "@/components/DeviceCard/DeviceCard";
import CurrentDetection from "@/components/CurrentDetection/CurrentDetection";
import RecentAttackTable from "@/components/AttackTable/RecentAttackTable";
import PreventionActions from "@/components/PreventionActions/PreventionActions";
import DetectionEngine from "@/components/DetectionEngine/DetectionEngine";
import NetworkActivity from "@/components/NetworkActivity/NetworkActivity";
import GatewayStatus from "@/components/GatewayStatus/GatewayStatus";
import AlarmStatus from "@/components/AlarmStatus/AlarmStatus";
import LiveAlerts from "@/components/LiveAlerts/LiveAlerts";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { MonitorSmartphone } from "lucide-react";
import { stats, devices } from "@/data/dummyData";

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06 } },
};
const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

function DashboardHeader() {
  return (
    <div className="space-y-1">
      <h1 className="text-2xl font-semibold tracking-tight text-foreground">Dashboard</h1>
      <p className="text-sm text-muted-foreground">
        Real-time overview of your IoMT network security.
      </p>
    </div>
  );
}

function ConnectedDevices() {
  return (
    <Card className="bg-card/60 backdrop-blur-md">
      <CardHeader className="space-y-1">
        <CardTitle className="flex items-center gap-2 text-base">
          <MonitorSmartphone className="size-4 text-primary" />
          Connected Devices
        </CardTitle>
        <CardDescription>IoMT endpoints on the gateway</CardDescription>
      </CardHeader>
      <CardContent className="space-y-2.5">
        {devices.map((d) => <DeviceCard key={d.id} device={d} />)}
      </CardContent>
    </Card>
  );
}

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* 1. Header */}
      <DashboardHeader />

      {/* 2. System Status cards */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6"
      >
        {stats.map((s) => (
          <motion.div key={s.key} variants={item}>
            <StatusCard title={s.title} value={s.value} icon={s.icon} status={s.status} trend={s.trend} />
          </motion.div>
        ))}
      </motion.div>

      {/* 4. Live Network Traffic */}
      <LiveTrafficChart />

      {/* 5. Current Detection + Connected Devices */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <CurrentDetection />
        </div>
        <ConnectedDevices />
      </div>

      {/* 6. Gateway + Alarm status cards */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <GatewayStatus />
        <AlarmStatus />
      </div>

      {/* 7. Recent Attack Logs */}
      <RecentAttackTable />

      {/* 8. Prevention Actions + Detection Engine + Network Activity */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <PreventionActions />
        <DetectionEngine />
        <NetworkActivity />
      </div>

      {/* 9. Live Alerts */}
      <LiveAlerts />
    </div>
  );
}
