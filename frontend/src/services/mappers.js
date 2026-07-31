// ---------------------------------------------------------------------------
// EdgeGuardian — API → UI mappers
// ---------------------------------------------------------------------------
// The backend and the (originally mock-driven) UI components use different
// field names. These pure functions translate raw backend payloads into the
// exact prop shapes the components already expect, so the components need no
// structural changes.
// ---------------------------------------------------------------------------

// Format an ISO timestamp as HH:MM:SS (local). Falls back to the raw string.
function toClockTime(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
}

// Relative "Xs ago" / "Xm ago" from an ISO timestamp (best-effort).
function relativeTime(iso) {
  if (!iso) return "—";
  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return iso;
  const secs = Math.max(0, Math.round((Date.now() - then) / 1000));
  if (secs < 60) return `${secs}s ago`;
  const mins = Math.round(secs / 60);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.round(hrs / 24)}d ago`;
}

// --- System / Gateway ------------------------------------------------------
// SystemMetrics + NetworkMetrics -> GatewayStatus card props.
export function mapGatewayStatus(system, network) {
  const s = system ?? {};
  return {
    device: "Raspberry Pi 5",
    gateway: network || system ? "Online" : "Offline",
    cpuTemp: s.cpu_temperature_c != null ? `${Math.round(s.cpu_temperature_c)}°C` : "N/A",
    cpuUsage: s.cpu_usage_percent != null ? `${Math.round(s.cpu_usage_percent)}%` : "—",
    ramUsage: s.ram_usage_percent != null ? `${Math.round(s.ram_usage_percent)}%` : "—",
    storageUsage: s.disk_usage_percent != null ? `${Math.round(s.disk_usage_percent)}%` : "—",
    uptime: s.uptime_human ?? "—",
  };
}

// --- Stat cards ------------------------------------------------------------
// Build the top row of StatusCards from live system/network/device/attack data.
// Values not backed by a real metric fall back to sensible derived counts.
export function mapStatCards({ system, network, devices, attacks, alerts }) {
  const deviceList = devices ?? [];
  const attackList = attacks ?? [];
  const alertList = alerts ?? [];

  const onlineDevices = deviceList.filter((d) => d.status === "online").length;
  const activeThreats = alertList.filter((a) => !a.acknowledged).length;
  const blockedAttacks = attackList.filter((a) => a.blocked).length;

  const pps = network?.packets_per_sec;
  const cpu = system?.cpu_usage_percent;
  const ram = system?.ram_usage_percent;

  return [
    {
      key: "connected-devices",
      title: "Connected Devices",
      value: String(onlineDevices),
      icon: "cpu",
      status: "info",
    },
    {
      key: "active-threats",
      title: "Active Threats",
      value: String(activeThreats),
      icon: "shield-alert",
      status: activeThreats > 0 ? "danger" : "success",
    },
    {
      key: "blocked-attacks",
      title: "Blocked Attacks",
      value: String(blockedAttacks),
      icon: "shield-ban",
      status: "success",
    },
    {
      key: "packets-sec",
      title: "Packets / sec",
      value: pps != null ? Math.round(pps).toLocaleString() : "—",
      icon: "activity",
      status: "info",
    },
    {
      key: "cpu-usage",
      title: "CPU Usage",
      value: cpu != null ? `${Math.round(cpu)}%` : "—",
      icon: "gauge",
      status: cpu != null && cpu >= 80 ? "danger" : cpu != null && cpu >= 60 ? "warning" : "info",
    },
    {
      key: "ram-usage",
      title: "RAM Usage",
      value: ram != null ? `${Math.round(ram)}%` : "—",
      icon: "memory-stick",
      status: ram != null && ram >= 85 ? "danger" : ram != null && ram >= 70 ? "warning" : "info",
    },
  ];
}

// --- Devices ---------------------------------------------------------------
// Backend Device -> DeviceCard props.
export function mapDevices(devices) {
  return (devices ?? []).map((d) => ({
    id: d.id,
    name: d.name,
    ip: d.ip_address,
    // Preserve the true backend status (online | quarantined | offline).
    status: d.status ?? "offline",
    lastHeartbeat: relativeTime(d.last_seen),
    // No RF signal metric on the backend; approximate from risk (lower = better).
    signal: d.status === "online" ? Math.max(1, 4 - Math.round((d.risk_score ?? 0) / 25)) : 0,
  }));
}

// --- Attacks (mock logs, not ML) -------------------------------------------
// Backend Attack -> RecentAttackTable row props.
export function mapAttacks(attacks) {
  return (attacks ?? []).map((a) => ({
    id: a.id,
    time: toClockTime(a.timestamp),
    type: a.attack_type,
    sourceIp: a.source_ip,
    target: a.target_ip,
    confidence: Math.round((a.confidence ?? 0) * 100),
    severity: a.severity,
    action: a.blocked ? "Blocked" : "Monitored",
  }));
}

// --- Alerts ----------------------------------------------------------------
// Backend Alert -> LiveAlerts row props.
export function mapAlerts(alerts) {
  return (alerts ?? []).map((al) => ({
    id: al.id,
    time: toClockTime(al.timestamp),
    type: al.title,
    sourceIp: al.source_ip ?? "—",
    action: al.acknowledged ? "Acknowledged" : "Pending",
    severity: al.severity,
    status: al.acknowledged ? "mitigated" : "active",
  }));
}
