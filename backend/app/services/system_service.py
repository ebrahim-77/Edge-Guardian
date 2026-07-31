# ---------------------------------------------------------------------------
# EdgeGuardian — System service
# ---------------------------------------------------------------------------
from app.core.logger import get_logger
from app.models.system import SystemMetrics
from app.utils import system_info

logger = get_logger("edgeguardian.service.system")


class SystemService:
    """Collects host system metrics via psutil and shapes them for the API."""

    def get_metrics(self) -> SystemMetrics:
        memory = system_info.get_memory()
        disk = system_info.get_disk()
        uptime = system_info.get_uptime()

        return SystemMetrics(
            cpu_usage_percent=system_info.get_cpu_usage(),
            cpu_temperature_c=system_info.get_cpu_temperature(),
            **memory,
            **disk,
            **uptime,
        )
