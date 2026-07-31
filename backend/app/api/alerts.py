# ---------------------------------------------------------------------------
# EdgeGuardian — Alerts router  (/api/alerts)
# ---------------------------------------------------------------------------
# Serves security alerts. Backed by mock JSON today (data folder).
# ---------------------------------------------------------------------------
from typing import List

from fastapi import APIRouter, Depends

from app.api.dependencies import get_alert_service
from app.core.response import APIResponse, success_response
from app.models.alert import Alert
from app.services.alert_service import AlertService

router = APIRouter(prefix="/alerts", tags=["alerts"])


@router.get("", response_model=APIResponse[List[Alert]])
def list_alerts(service: AlertService = Depends(get_alert_service)):
    """Return all security alerts."""
    alerts = service.get_all()
    return success_response(data=alerts, message="Alerts retrieved")


@router.get("/{alert_id}", response_model=APIResponse[Alert])
def get_alert(alert_id: str, service: AlertService = Depends(get_alert_service)):
    """Return a single alert by id (404 if not found)."""
    alert = service.get_by_id(alert_id)
    return success_response(data=alert, message="Alert retrieved")
