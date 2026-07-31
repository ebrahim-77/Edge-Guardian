# ---------------------------------------------------------------------------
# EdgeGuardian — Attack schema
# ---------------------------------------------------------------------------
# This is the shape returned by the attack service. It is intentionally
# aligned with what the LightGBM predictor will eventually produce, so that
# swapping the mock classification for a real `predictor.predict(features)`
# call does NOT change this contract (and therefore does not touch the
# frontend). See app/services/attack_service.py.
# ---------------------------------------------------------------------------
from typing import Optional

from pydantic import BaseModel, Field


class Attack(BaseModel):
    """A detected / classified attack event."""

    id: str = Field(..., description="Stable attack identifier")
    attack_type: str = Field(
        ..., description="Predicted class label, e.g. 'DDoS', 'MITM', 'Benign'"
    )
    confidence: float = Field(..., description="Model confidence 0.0-1.0")
    source_ip: str = Field(..., description="Attacker source IP")
    target_ip: str = Field(..., description="Targeted device IP")
    protocol: str = Field(..., description="Network protocol, e.g. 'TCP', 'UDP'")
    severity: str = Field(..., description="'low' | 'medium' | 'high' | 'critical'")
    timestamp: str = Field(..., description="ISO-8601 timestamp of detection")
    blocked: bool = Field(..., description="Whether the IPS blocked the flow")
    device_id: Optional[str] = Field(None, description="Associated device id, if any")


class AttackPrediction(BaseModel):
    """
    Output contract of the ML layer (app/ml/predictor.py).

    The mock classifier and the future LightGBM model both return this shape,
    which the attack service maps onto an `Attack`. Keeping this stable is
    what allows requirement #13 (single-function swap) to hold.
    """

    attack_type: str = Field(..., description="Predicted class label")
    confidence: float = Field(..., description="Model confidence 0.0-1.0")
    severity: str = Field(..., description="Derived severity bucket")
