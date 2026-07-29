import { motion } from "framer-motion";
import { ShieldCheck, ShieldAlert } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { currentDetection } from "@/data/dummyData";

function Field({ label, value, mono }) {
  return (
    <div className="space-y-0.5">
      <p className="text-[11px] uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className={cn("text-sm font-medium text-foreground", mono && "font-mono")}>{value}</p>
    </div>
  );
}

export default function CurrentDetection({ detection = currentDetection }) {
  const isAttack = detection.status === "attack";
  const Icon = isAttack ? ShieldAlert : ShieldCheck;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <Card
        className={cn(
          "relative gap-4 overflow-hidden py-5 backdrop-blur-md transition-colors",
          isAttack
            ? "border-destructive/40 bg-destructive/10"
            : "border-success/40 bg-success/10"
        )}
      >
        {/* animated glow */}
        <motion.div
          aria-hidden
          className={cn(
            "pointer-events-none absolute -right-10 -top-10 size-40 rounded-full blur-3xl",
            isAttack ? "bg-destructive/30" : "bg-success/25"
          )}
          animate={{ opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="relative flex items-center justify-between px-5">
          <div className="flex items-center gap-3">
            <div
              className={cn(
                "flex size-11 items-center justify-center rounded-xl ring-1",
                isAttack ? "bg-destructive/15 ring-destructive/40" : "bg-success/15 ring-success/40"
              )}
            >
              <Icon className={cn("size-6", isAttack ? "text-destructive" : "text-success")} />
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
                Current Detection
              </p>
              <p className={cn("text-lg font-semibold", isAttack ? "text-destructive" : "text-success")}>
                {isAttack ? "Attack Detected" : "No Threat Detected"}
              </p>
            </div>
          </div>
          <Badge variant={isAttack ? "danger" : "success"} className="text-sm">
            {isAttack ? `${detection.confidence}% confidence` : "Benign"}
          </Badge>
        </div>

        {isAttack ? (
          <div className="relative grid grid-cols-2 gap-4 px-5 sm:grid-cols-3">
            <Field label="Attack Type" value={detection.attackType} />
            <Field label="Confidence" value={`${detection.confidence}%`} />
            <Field label="Source IP" value={detection.sourceIp} mono />
            <Field label="Target Device" value={detection.targetDevice} />
            <Field label="Action Taken" value={detection.actionTaken} />
            <Field label="Status" value="Mitigated" />
          </div>
        ) : (
          <div className="relative grid grid-cols-2 gap-4 px-5 sm:grid-cols-3">
            <Field label="Status" value="Benign" />
            <Field label="Threat" value="None" />
            <Field label="Action Taken" value="Monitoring" />
          </div>
        )}
      </Card>
    </motion.div>
  );
}
