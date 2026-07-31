# ---------------------------------------------------------------------------
# EdgeGuardian — Alert schema
# ---------------------------------------------------------------------------
from typing import Optional

from pydantic import BaseModel, Field


class Alert(BaseModel):
    """A security alert surfaced to the dashboard."""

    id: str = Field(..., description="Stable alert identifier")
    title: str = Field(..., description="Short alert headline")
    description: str = Field(..., description="Full alert detail")
    severity: str = Field(..., description="'low' | 'medium' | 'high' | 'critical'")
    source_ip: Optional[str] = Field(None, description="Originating IP, if known")
    device_id: Optional[str] = Field(None, description="Associated device id, if any")
    timestamp: str = Field(..., description="ISO-8601 timestamp of the alert")
    acknowledged: bool = Field(False, description="Whether an operator has acknowledged it")
