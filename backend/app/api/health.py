# ---------------------------------------------------------------------------
# EdgeGuardian — Health router  (/api/health)
# ---------------------------------------------------------------------------
# Lightweight liveness/readiness probe for load balancers, systemd, and the
# frontend. Also reports whether the ML predictor is loaded (is_ready) so
# monitoring can tell when the model has been enabled.
# ---------------------------------------------------------------------------
from fastapi import APIRouter

from app.core.config import settings
from app.core.response import APIResponse, success_response
from app.ml.predictor import predictor

router = APIRouter(prefix="/health", tags=["health"])


@router.get("", response_model=APIResponse[dict])
def health_check():
    """Return service liveness plus basic app/ML status."""
    data = {
        "status": "ok",
        "app": settings.APP_NAME,
        "version": settings.APP_VERSION,
        "ml_enabled": settings.ML_ENABLED,
        "ml_ready": predictor.is_ready,
    }
    return success_response(data=data, message="Service healthy")
