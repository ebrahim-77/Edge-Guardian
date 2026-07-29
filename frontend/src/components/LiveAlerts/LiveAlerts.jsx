import { motion } from "framer-motion";
import { BellRing } from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { liveAlerts } from "@/data/dummyData";

const severityVariant = {
  critical: "danger",
  high: "warning",
  medium: "info",
  low: "secondary",
};

const statusVariant = {
  active: "danger",
  mitigated: "success",
  monitored: "info",
};

export default function LiveAlerts({ data = liveAlerts }) {
  return (
    <Card className="bg-card/60 backdrop-blur-md">
      <CardHeader className="space-y-1">
        <CardTitle className="flex items-center gap-2 text-base">
          <BellRing className="size-4 text-primary" />
          Live Alerts
        </CardTitle>
        <CardDescription>Real-time detections, newest first</CardDescription>
      </CardHeader>
      <CardContent className="px-2">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead>Time</TableHead>
              <TableHead>Attack Type</TableHead>
              <TableHead>Source IP</TableHead>
              <TableHead>Action Taken</TableHead>
              <TableHead>Severity</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((al, i) => (
              <motion.tr
                key={al.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: i * 0.04 }}
                className="border-b border-border transition-colors hover:bg-muted/40"
              >
                <TableCell className="font-mono text-xs text-muted-foreground">
                  {al.time}
                </TableCell>
                <TableCell className="font-medium text-foreground">
                  {al.type}
                </TableCell>
                <TableCell className="font-mono text-xs text-muted-foreground">
                  {al.sourceIp}
                </TableCell>
                <TableCell className="text-foreground">{al.action}</TableCell>
                <TableCell>
                  <Badge
                    variant={severityVariant[al.severity] ?? "secondary"}
                    className="capitalize"
                  >
                    {al.severity}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge
                    variant={statusVariant[al.status] ?? "outline"}
                    className="capitalize"
                  >
                    {al.status}
                  </Badge>
                </TableCell>
              </motion.tr>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
