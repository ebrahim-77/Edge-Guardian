import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

// Small 4-bar signal indicator driven by `strength` (0-4)
function SignalIcon({ strength = 0, online }) {
  const heights = ["h-1.5", "h-2.5", "h-3.5", "h-4.5"];
  return (
    <div className="flex items-end gap-0.5" aria-label={`Signal ${strength}/4`}>
      {heights.map((h, i) => (
        <span
          key={i}
          className={cn(
            "w-1 rounded-sm",
            h,
            i < strength
              ? online
                ? "bg-success"
                : "bg-muted-foreground"
              : "bg-muted"
          )}
        />
      ))}
    </div>
  );
}

export default function DeviceCard({ device }) {
  const online = device.status === "online";

  return (
    <motion.div
      initial={{ opacity: 0, x: 8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ scale: 1.01 }}
      className={cn(
        "flex items-center gap-3 rounded-lg border border-border bg-card/60 p-3 backdrop-blur-md transition-colors",
        "hover:border-primary/40"
      )}
    >
      {/* status dot */}
      <span className="relative flex size-2.5 shrink-0">
        {online && (
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-75" />
        )}
        <span
          className={cn(
            "relative inline-flex size-2.5 rounded-full",
            online ? "bg-success" : "bg-muted-foreground"
          )}
        />
      </span>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-foreground">
          {device.name}
        </p>
        <p className="font-mono text-xs text-muted-foreground">{device.ip}</p>
      </div>

      <div className="flex flex-col items-end gap-1">
        <SignalIcon strength={device.signal} online={online} />
        <span
          className={cn(
            "text-[11px]",
            online ? "text-success" : "text-muted-foreground"
          )}
        >
          {online ? device.lastHeartbeat : "Offline"}
        </span>
      </div>
    </motion.div>
  );
}
