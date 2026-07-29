import { motion } from "framer-motion";
import { ShieldAlert } from "lucide-react";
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
import { recentAttacks } from "@/data/dummyData";
import { cn } from "@/lib/utils";

const severityVariant = {
  critical: "danger",
  high: "warning",
  medium: "info",
  low: "secondary",
};

const actionVariant = {
  Blocked: "danger",
  Quarantined: "warning",
  "Rate-limited": "warning",
  Monitored: "info",
};

function ConfidenceBar({ value }) {
  return (
    <div className="flex items-center gap-2">
      <div className="h-1.5 w-16 overflow-hidden rounded-full bg-muted">
        <div
          className={cn(
            "h-full rounded-full",
            value >= 90
              ? "bg-destructive"
              : value >= 75
                ? "bg-warning"
                : "bg-primary"
          )}
          style={{ width: `${value}%` }}
        />
      </div>
      <span className="text-xs tabular-nums text-muted-foreground">
        {value}%
      </span>
    </div>
  );
}

export default function RecentAttackTable({ data = recentAttacks }) {
  return (
    <Card className="bg-card/60 backdrop-blur-md">
      <CardHeader className="space-y-1">
        <CardTitle className="flex items-center gap-2 text-base">
          <ShieldAlert className="size-4 text-destructive" />
          Recent Attacks
        </CardTitle>
        <CardDescription>
          Latest detections across the IoMT network
        </CardDescription>
      </CardHeader>
      <CardContent className="px-2">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead>Time</TableHead>
              <TableHead>Attack Type</TableHead>
              <TableHead>Source IP</TableHead>
              <TableHead>Target Device</TableHead>
              <TableHead>Confidence</TableHead>
              <TableHead>Severity</TableHead>
              <TableHead>Action Taken</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((atk, i) => (
              <motion.tr
                key={atk.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: i * 0.04 }}
                className="border-b border-border transition-colors hover:bg-muted/40"
              >
                <TableCell className="font-mono text-xs text-muted-foreground">
                  {atk.time}
                </TableCell>
                <TableCell className="font-medium text-foreground">
                  {atk.type}
                </TableCell>
                <TableCell className="font-mono text-xs text-muted-foreground">
                  {atk.sourceIp}
                </TableCell>
                <TableCell className="text-foreground">{atk.target}</TableCell>
                <TableCell>
                  <ConfidenceBar value={atk.confidence} />
                </TableCell>
                <TableCell>
                  <Badge
                    variant={severityVariant[atk.severity] ?? "secondary"}
                    className="capitalize"
                  >
                    {atk.severity}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge variant={actionVariant[atk.action] ?? "outline"}>
                    {atk.action}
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
