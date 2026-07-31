# ---------------------------------------------------------------------------
# EdgeGuardian — System info collection (psutil)
# ---------------------------------------------------------------------------
# Thin wrappers around psutil so the SystemService stays free of platform
# quirks. CPU temperature in particular is not available on every platform
# (notably Windows dev machines) — we degrade gracefully to None there and it
# will populate correctly on the Raspberry Pi 5.
# ---------------------------------------------------------------------------
import time
from typing import Optional

import psutil

from app.utils.constants import BYTES_PER_GB, BYTES_PER_MB
from app.utils.helper import humanize_uptime, round_to


def get_cpu_usage() -> float:
    """Instantaneous overall CPU utilisation (%)."""
    return round_to(psutil.cpu_percent(interval=None))


def get_memory() -> dict:
    """RAM utilisation summary."""
    mem = psutil.virtual_memory()
    return {
        "ram_usage_percent": round_to(mem.percent),
        "ram_used_mb": round_to(mem.used / BYTES_PER_MB),
        "ram_total_mb": round_to(mem.total / BYTES_PER_MB),
    }


def get_disk(path: str = "/") -> dict:
    """Root-filesystem utilisation summary."""
    # On Windows dev machines '/' resolves to the current drive root; on the
    # Raspberry Pi this is the actual root filesystem.
    disk = psutil.disk_usage(path)
    return {
        "disk_usage_percent": round_to(disk.percent),
        "disk_used_gb": round_to(disk.used / BYTES_PER_GB),
        "disk_total_gb": round_to(disk.total / BYTES_PER_GB),
    }


def get_cpu_temperature() -> Optional[float]:
    """
    CPU temperature in °C, or None if the platform can't report it.

    `psutil.sensors_temperatures` does not exist on Windows and may return an
    empty mapping on some Linux hosts — both cases yield None here.
    """
    sensors = getattr(psutil, "sensors_temperatures", None)
    if sensors is None:
        return None

    try:
        temps = sensors()
    except Exception:
        return None

    if not temps:
        return None

    # Prefer the Raspberry Pi SoC sensor when present, else take the first
    # reading available.
    for key in ("cpu_thermal", "coretemp", "cpu-thermal"):
        if key in temps and temps[key]:
            return round_to(temps[key][0].current)

    for readings in temps.values():
        if readings:
            return round_to(readings[0].current)
    return None


def get_uptime() -> dict:
    """Seconds since boot plus a human-readable form."""
    uptime_seconds = time.time() - psutil.boot_time()
    return {
        "uptime_seconds": round_to(uptime_seconds),
        "uptime_human": humanize_uptime(uptime_seconds),
    }
