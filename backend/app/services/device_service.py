# ---------------------------------------------------------------------------
# EdgeGuardian — Device service
# ---------------------------------------------------------------------------
from typing import List

from app.core.exceptions import ResourceNotFoundError
from app.core.logger import get_logger
from app.models.device import Device
from app.utils.constants import DEVICES_FILE
from app.utils.helper import load_json_data

logger = get_logger("edgeguardian.service.device")


class DeviceService:
    """Serves connected-device inventory from mock JSON (data folder)."""

    def get_all(self) -> List[Device]:
        raw = load_json_data(DEVICES_FILE)
        return [Device(**item) for item in raw]

    def get_by_id(self, device_id: str) -> Device:
        for device in self.get_all():
            if device.id == device_id:
                return device
        raise ResourceNotFoundError(f"Device '{device_id}' not found")
