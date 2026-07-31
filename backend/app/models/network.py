# ---------------------------------------------------------------------------
# EdgeGuardian — Network metrics schema
# ---------------------------------------------------------------------------
from pydantic import BaseModel, Field


class NetworkMetrics(BaseModel):
    """Aggregate network I/O counters plus a derived packets/sec rate."""

    bytes_sent: int = Field(..., description="Total bytes sent since boot")
    bytes_recv: int = Field(..., description="Total bytes received since boot")
    packets_sent: int = Field(..., description="Total packets sent since boot")
    packets_recv: int = Field(..., description="Total packets received since boot")
    upload_mb: float = Field(..., description="Total uploaded (MB)")
    download_mb: float = Field(..., description="Total downloaded (MB)")
    # Rates are derived by comparing the current counters with the previous
    # sample held in the service. They are 0.0 on the very first request.
    packets_per_sec: float = Field(..., description="Total packets/sec since last sample")
    packets_sent_per_sec: float = Field(..., description="Packets sent/sec since last sample")
    packets_recv_per_sec: float = Field(..., description="Packets received/sec since last sample")
