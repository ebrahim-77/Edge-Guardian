# ---------------------------------------------------------------------------
# EdgeGuardian — Network router  (/api/network)
# ---------------------------------------------------------------------------
# Exposes network throughput metrics (bytes/packets sent & received, upload/
# download MB, packets/sec). The packets/sec rate is derived from the previous
# sample, which is why NetworkService is injected as a shared singleton (see
# app/api/dependencies.py).
# ---------------------------------------------------------------------------
from fastapi import APIRouter, Depends

from app.api.dependencies import get_network_service
from app.core.response import APIResponse, success_response
from app.models.network import NetworkMetrics
from app.services.network_service import NetworkService

router = APIRouter(prefix="/network", tags=["network"])


@router.get("", response_model=APIResponse[NetworkMetrics])
def read_network_metrics(service: NetworkService = Depends(get_network_service)):
    """Return current network throughput and per-second packet rates."""
    metrics = service.get_metrics()
    return success_response(data=metrics, message="Network metrics collected")
