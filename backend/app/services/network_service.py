# ---------------------------------------------------------------------------
# EdgeGuardian — Network service
# ---------------------------------------------------------------------------
# Computes packets/sec by comparing the current counter snapshot against the
# previous one. That per-second rate needs state to persist BETWEEN requests,
# so this service is used as a singleton (see app/api/dependencies or the
# router's dependency provider) — a fresh instance per request would always
# report a rate of 0.
# ---------------------------------------------------------------------------
from typing import Optional

from app.core.logger import get_logger
from app.models.network import NetworkMetrics
from app.utils import network_info
from app.utils.constants import BYTES_PER_MB
from app.utils.helper import round_to

logger = get_logger("edgeguardian.service.network")


class NetworkService:
    """Reads network counters and derives per-second packet rates."""

    def __init__(self) -> None:
        # Holds the previous snapshot ({bytes/packets..., timestamp}).
        self._previous: Optional[dict] = None

    def get_metrics(self) -> NetworkMetrics:
        current = network_info.get_net_counters()

        pps = pps_sent = pps_recv = 0.0
        if self._previous is not None:
            elapsed = current["timestamp"] - self._previous["timestamp"]
            if elapsed > 0:
                d_sent = current["packets_sent"] - self._previous["packets_sent"]
                d_recv = current["packets_recv"] - self._previous["packets_recv"]
                pps_sent = round_to(max(d_sent, 0) / elapsed)
                pps_recv = round_to(max(d_recv, 0) / elapsed)
                pps = round_to(pps_sent + pps_recv)

        # Remember this snapshot for the next request's delta.
        self._previous = current

        return NetworkMetrics(
            bytes_sent=current["bytes_sent"],
            bytes_recv=current["bytes_recv"],
            packets_sent=current["packets_sent"],
            packets_recv=current["packets_recv"],
            upload_mb=round_to(current["bytes_sent"] / BYTES_PER_MB),
            download_mb=round_to(current["bytes_recv"] / BYTES_PER_MB),
            packets_per_sec=pps,
            packets_sent_per_sec=pps_sent,
            packets_recv_per_sec=pps_recv,
        )
