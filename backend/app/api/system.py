# ---------------------------------------------------------------------------
# EdgeGuardian — System router  (/api/system)
# ---------------------------------------------------------------------------
# Exposes host system metrics (CPU, RAM, disk, temperature, uptime) collected
# via psutil. The router stays thin: it delegates to SystemService (injected)
# and wraps the result in the standard APIResponse envelope.
# ---------------------------------------------------------------------------
from fastapi import APIRouter, Depends

from app.api.dependencies import get_system_service
from app.core.response import APIResponse, success_response
from app.models.system import SystemMetrics
from app.services.system_service import SystemService

router = APIRouter(prefix="/system", tags=["system"])


@router.get("", response_model=APIResponse[SystemMetrics])
def read_system_metrics(service: SystemService = Depends(get_system_service)):
    """Return current CPU / RAM / disk / temperature / uptime metrics."""
    metrics = service.get_metrics()
    return success_response(data=metrics, message="System metrics collected")
