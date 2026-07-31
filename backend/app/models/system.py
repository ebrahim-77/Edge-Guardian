# ---------------------------------------------------------------------------
# EdgeGuardian — System metrics schema
# ---------------------------------------------------------------------------
from typing import Optional

from pydantic import BaseModel, Field


class SystemMetrics(BaseModel):
    """Live host metrics for the Raspberry Pi 5 gateway (via psutil)."""

    cpu_usage_percent: float = Field(..., description="Overall CPU utilisation (%)")
    ram_usage_percent: float = Field(..., description="RAM utilisation (%)")
    ram_used_mb: float = Field(..., description="RAM used (MB)")
    ram_total_mb: float = Field(..., description="RAM total (MB)")
    disk_usage_percent: float = Field(..., description="Root filesystem utilisation (%)")
    disk_used_gb: float = Field(..., description="Disk used (GB)")
    disk_total_gb: float = Field(..., description="Disk total (GB)")
    cpu_temperature_c: Optional[float] = Field(
        None, description="CPU temperature (°C); null if the platform cannot report it"
    )
    uptime_seconds: float = Field(..., description="Seconds since boot")
    uptime_human: str = Field(..., description="Human-readable uptime, e.g. '27d 14h'")
