# ---------------------------------------------------------------------------
# EdgeGuardian — Devices router  (/api/devices)
# ---------------------------------------------------------------------------
# Serves the connected-device inventory. Backed by mock JSON today (data
# folder); the service interface stays the same when a real device store is
# wired in later.
# ---------------------------------------------------------------------------
from typing import List

from fastapi import APIRouter, Depends

from app.api.dependencies import get_device_service
from app.core.response import APIResponse, success_response
from app.models.device import Device
from app.services.device_service import DeviceService

router = APIRouter(prefix="/devices", tags=["devices"])


@router.get("", response_model=APIResponse[List[Device]])
def list_devices(service: DeviceService = Depends(get_device_service)):
    """Return all known devices."""
    devices = service.get_all()
    return success_response(data=devices, message="Devices retrieved")


@router.get("/{device_id}", response_model=APIResponse[Device])
def get_device(device_id: str, service: DeviceService = Depends(get_device_service)):
    """Return a single device by id (404 if not found)."""
    device = service.get_by_id(device_id)
    return success_response(data=device, message="Device retrieved")
