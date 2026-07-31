# ---------------------------------------------------------------------------
# EdgeGuardian — Device schema
# ---------------------------------------------------------------------------
from typing import Optional

from pydantic import BaseModel, Field


class Device(BaseModel):
    """A connected IoMT / network device tracked by the gateway."""

    id: str = Field(..., description="Stable device identifier")
    name: str = Field(..., description="Human-readable device name")
    ip_address: str = Field(..., description="Current IPv4/IPv6 address")
    mac_address: str = Field(..., description="Hardware MAC address")
    device_type: str = Field(..., description="e.g. 'infusion_pump', 'monitor', 'router'")
    status: str = Field(..., description="'online' | 'offline' | 'quarantined'")
    last_seen: str = Field(..., description="ISO-8601 timestamp of last activity")
    risk_score: Optional[float] = Field(
        None, description="0-100 risk score assigned by the IDS (null if unscored)"
    )
