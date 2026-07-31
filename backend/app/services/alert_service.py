# ---------------------------------------------------------------------------
# EdgeGuardian — Alert service
# ---------------------------------------------------------------------------
from typing import List

from app.core.exceptions import ResourceNotFoundError
from app.core.logger import get_logger
from app.models.alert import Alert
from app.utils.constants import ALERTS_FILE
from app.utils.helper import load_json_data

logger = get_logger("edgeguardian.service.alert")


class AlertService:
    """Serves security alerts from mock JSON (data folder)."""

    def get_all(self) -> List[Alert]:
        raw = load_json_data(ALERTS_FILE)
        return [Alert(**item) for item in raw]

    def get_by_id(self, alert_id: str) -> Alert:
        for alert in self.get_all():
            if alert.id == alert_id:
                return alert
        raise ResourceNotFoundError(f"Alert '{alert_id}' not found")
