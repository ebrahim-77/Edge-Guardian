# ---------------------------------------------------------------------------
# EdgeGuardian — Shared constants
# ---------------------------------------------------------------------------
# Centralises literals used across services/routers so they stay consistent
# and are easy to tune for the Raspberry Pi deployment.
# ---------------------------------------------------------------------------

# Bytes-per-unit conversion helpers.
BYTES_PER_MB = 1024 * 1024
BYTES_PER_GB = 1024 * 1024 * 1024

# Data file names inside settings.DATA_DIR. Services resolve these against the
# configured data directory rather than hard-coding paths.
DEVICES_FILE = "devices.json"
ALERTS_FILE = "alerts.json"
ATTACKS_FILE = "attacks.json"

# Severity vocabulary shared by alerts/attacks.
SEVERITY_LOW = "low"
SEVERITY_MEDIUM = "medium"
SEVERITY_HIGH = "high"
SEVERITY_CRITICAL = "critical"

SEVERITIES = (SEVERITY_LOW, SEVERITY_MEDIUM, SEVERITY_HIGH, SEVERITY_CRITICAL)
