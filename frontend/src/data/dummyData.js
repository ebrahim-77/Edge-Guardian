// ---------------------------------------------------------------------------
// EdgeGuardian — IoMT Gateway IDS/IDPS
// Single source of truth for the (single-page) monitoring console.
// Frontend only — no backend / no live calls.
// ---------------------------------------------------------------------------

// System Status — health stat cards --------------------------------------
// status: success | warning | danger | info
export const stats = [
  {
    key: "connected-devices",
    title: "Connected Devices",
    value: "128",
    icon: "cpu",
    status: "info",
    trend: { direction: "up", value: "+6 today" },
  },
  {
    key: "active-threats",
    title: "Active Threats",
    value: "3",
    icon: "shield-alert",
    status: "danger",
    trend: { direction: "up", value: "+2 last hour" },
  },
  {
    key: "blocked-attacks",
    title: "Blocked Attacks",
    value: "1,204",
    icon: "shield-ban",
    status: "success",
    trend: { direction: "up", value: "+128 (24h)" },
  },
  {
    key: "packets-sec",
    title: "Packets / sec",
    value: "18,432",
    icon: "activity",
    status: "info",
    trend: { direction: "up", value: "+3.2%" },
  },
  {
    key: "cpu-usage",
    title: "CPU Usage",
    value: "42%",
    icon: "gauge",
    status: "warning",
    trend: { direction: "down", value: "-8% vs avg" },
  },
  {
    key: "ram-usage",
    title: "RAM Usage",
    value: "63%",
    icon: "memory-stick",
    status: "info",
    trend: { direction: "up", value: "+4% vs avg" },
  },
];

// Current Threat Status — top banner ---------------------------------------
// level: protected | elevated | critical
export const threatStatus = {
  level: "elevated",
  headline: "System Protected",
  summary: "Gateway is actively inspecting traffic. Elevated threat activity detected.",
  activeThreats: 3,
  blocked24h: 1204,
  uptime: "27d 14h",
  lastSync: "2 min ago",
};

// Live Network Traffic — rolling window seed -------------------------------
// Chart appends synthesized points client-side within these ranges.
export const liveTrafficSeed = Array.from({ length: 24 }, (_, i) => ({
  t: i,
  incoming: 8000 + Math.round(Math.sin(i / 2) * 2200 + Math.random() * 1500),
  outgoing: 5200 + Math.round(Math.cos(i / 3) * 1600 + Math.random() * 1200),
}));

export const liveTrafficRanges = {
  incoming: { min: 6000, max: 14000 },
  outgoing: { min: 3500, max: 9000 },
};

// Current Detection — highlighted card -------------------------------------
// status: attack | benign
// Flip `status` to "benign" to preview the normal (green) state.
export const currentDetection = {
  status: "attack",
  attackType: "DDoS Flood (SYN)",
  confidence: 98,
  sourceIp: "203.0.113.42",
  targetDevice: "Infusion Pump #07",
  actionTaken: "Blocked",
};

// Connected Devices --------------------------------------------------------
// status: online | offline
export const devices = [
  { id: "dev-07", name: "Infusion Pump #07", ip: "10.0.4.21", status: "online", lastHeartbeat: "2s ago", signal: 4 },
  { id: "dev-12", name: "Patient Monitor #12", ip: "10.0.4.42", status: "online", lastHeartbeat: "5s ago", signal: 3 },
  { id: "dev-03", name: "Ventilator #03", ip: "10.0.4.13", status: "online", lastHeartbeat: "1s ago", signal: 4 },
  { id: "dev-19", name: "MRI Scanner #01", ip: "10.0.5.10", status: "offline", lastHeartbeat: "4m ago", signal: 0 },
  { id: "dev-22", name: "Smart IV Stand #22", ip: "10.0.4.77", status: "online", lastHeartbeat: "8s ago", signal: 2 },
];

// Recent Attack Logs -------------------------------------------------------
// severity: critical | high | medium | low
export const recentAttacks = [
  { id: "atk-1024", time: "12:47:03", type: "DDoS Flood", sourceIp: "203.0.113.42", target: "Infusion Pump #07", confidence: 98, severity: "critical", action: "Blocked" },
  { id: "atk-1023", time: "12:41:55", type: "Port Scan", sourceIp: "198.51.100.17", target: "Gateway-01", confidence: 87, severity: "medium", action: "Monitored" },
  { id: "atk-1022", time: "12:38:12", type: "Malware C2", sourceIp: "185.220.101.5", target: "Patient Monitor #12", confidence: 94, severity: "high", action: "Quarantined" },
  { id: "atk-1021", time: "12:29:47", type: "ARP Spoofing", sourceIp: "10.0.4.88", target: "Ventilator #03", confidence: 76, severity: "high", action: "Blocked" },
  { id: "atk-1020", time: "12:21:30", type: "Brute Force", sourceIp: "192.0.2.211", target: "Admin Console", confidence: 82, severity: "medium", action: "Rate-limited" },
  { id: "atk-1019", time: "12:14:09", type: "SQL Injection", sourceIp: "203.0.113.99", target: "EHR API", confidence: 91, severity: "critical", action: "Blocked" },
];

// Network Activity — protocol usage (progress bars) ------------------------
export const protocolUsage = [
  { name: "TCP", value: 46, color: "var(--color-chart-1)" },
  { name: "UDP", value: 21, color: "var(--color-chart-2)" },
  { name: "MQTT", value: 18, color: "var(--color-chart-3)" },
  { name: "HTTP", value: 10, color: "var(--color-chart-5)" },
  { name: "ICMP", value: 5, color: "var(--color-chart-4)" },
];

// Network Activity — packet summary ----------------------------------------
export const networkSummary = {
  benignPackets: "1,284,905",
  attackPackets: "3,472",
  blockedPackets: "1,204",
  quarantinedDevices: 2,
};

// Prevention Actions — chronological activity list (newest first) ----------
// kind: block | quarantine | ratelimit | alarm | reset
export const preventionActions = [
  { id: "pa-1", time: "12:47:04", kind: "block", label: "Blocked 203.0.113.42", detail: "DDoS Flood → Infusion Pump #07" },
  { id: "pa-2", time: "12:44:18", kind: "ratelimit", label: "Rate Limited MQTT Device", detail: "Excessive publish rate throttled" },
  { id: "pa-3", time: "12:38:13", kind: "quarantine", label: "Quarantined Device", detail: "Patient Monitor #12 isolated" },
  { id: "pa-4", time: "12:31:07", kind: "alarm", label: "Alarm Triggered", detail: "Critical threat on gateway segment" },
  { id: "pa-5", time: "12:21:31", kind: "ratelimit", label: "Rate Limited Admin Console", detail: "Brute force login attempts" },
  { id: "pa-6", time: "12:14:10", kind: "block", label: "Blocked 203.0.113.99", detail: "SQL Injection → EHR API" },
];

// Detection Engine — on-device IDS model -----------------------------------
export const detectionEngine = {
  model: "LightGBM",
  status: "Loaded",
  featureCount: 32,
  inferenceMs: 4.2,
  accuracy: 99.4,
  lastUpdate: "2026-07-18 09:14",
};

// Gateway Status — Raspberry Pi 5 host -------------------------------------
export const gatewayStatus = {
  device: "Raspberry Pi 5",
  gateway: "Online",
  cpuTemp: "52°C",
  cpuUsage: "42%",
  ramUsage: "63%",
  storageUsage: "38%",
  uptime: "27d 14h",
};

// Alarm Status — physical alert peripherals --------------------------------
// state: ready | triggered
export const alarmStatus = {
  state: "ready",
  speaker: "Connected",
  buzzer: "Connected",
  lastTrigger: "12:31:07",
};

// Live Alerts — real-time alert feed (newest first) ------------------------
// severity: critical | high | medium | low
// status: active | mitigated | monitored
export const liveAlerts = [
  { id: "al-1", time: "12:47:03", type: "DDoS Flood", sourceIp: "203.0.113.42", action: "Blocked", severity: "critical", status: "mitigated" },
  { id: "al-2", time: "12:44:18", type: "MQTT Flood", sourceIp: "10.0.4.77", action: "Rate Limited", severity: "medium", status: "monitored" },
  { id: "al-3", time: "12:38:12", type: "Malware C2", sourceIp: "185.220.101.5", action: "Quarantined", severity: "high", status: "mitigated" },
  { id: "al-4", time: "12:31:07", type: "ARP Spoofing", sourceIp: "10.0.4.88", action: "Blocked", severity: "high", status: "active" },
  { id: "al-5", time: "12:21:30", type: "Brute Force", sourceIp: "192.0.2.211", action: "Rate Limited", severity: "medium", status: "mitigated" },
  { id: "al-6", time: "12:14:09", type: "SQL Injection", sourceIp: "203.0.113.99", action: "Blocked", severity: "critical", status: "mitigated" },
];

// Footer Status — system component health ----------------------------------
export const footerStatus = [
  { label: "Gateway", value: "Online", ok: true },
  { label: "Detection Engine", value: "Running", ok: true },
  { label: "Feature Extractor", value: "Active", ok: true },
  { label: "Firewall", value: "Active", ok: true },
  { label: "Alarm System", value: "Ready", ok: true },
];

// Top bar — compact gateway indicator --------------------------------------
export const gatewayIndicator = {
  gateway: "Online",
  totalPacketsInspected: "1,288,377",
};
