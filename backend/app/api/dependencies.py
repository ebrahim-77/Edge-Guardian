# ---------------------------------------------------------------------------
# EdgeGuardian — Dependency-injection providers
# ---------------------------------------------------------------------------
# Central place where FastAPI resolves the service objects each router needs
# (requirement #14). Keeping the providers here means routers stay thin and the
# wiring (which services are singletons vs. per-request) lives in ONE file.
#
# Singleton vs. per-request:
#   * NetworkService  -> singleton. It compares the current network-counter
#     snapshot against the PREVIOUS one to derive packets/sec, so its state must
#     survive between requests. A fresh instance per request would always
#     report a rate of 0.
#   * Predictor       -> singleton (module-level in app/ml/predictor.py) so the
#     one loaded LightGBM model is shared app-wide.
#   * AttackService   -> singleton, built once around that shared predictor.
#   * System/Device/Alert services are stateless, so a new instance per request
#     is perfectly fine (cheap and avoids shared mutable state).
# ---------------------------------------------------------------------------
from app.ml.predictor import predictor
from app.services.alert_service import AlertService
from app.services.attack_service import AttackService
from app.services.device_service import DeviceService
from app.services.network_service import NetworkService
from app.services.system_service import SystemService

# --- Stateful singletons ---------------------------------------------------
# Instantiated once at import time and reused for the lifetime of the process.
_network_service = NetworkService()
_attack_service = AttackService(predictor=predictor)


# --- Providers -------------------------------------------------------------
# Each function is used as a FastAPI dependency: `svc = Depends(get_*_service)`.

def get_system_service() -> SystemService:
    """Stateless — a new instance per request is fine."""
    return SystemService()


def get_network_service() -> NetworkService:
    """Shared singleton — preserves the previous snapshot for packets/sec."""
    return _network_service


def get_device_service() -> DeviceService:
    """Stateless — reads mock JSON on each call."""
    return DeviceService()


def get_alert_service() -> AlertService:
    """Stateless — reads mock JSON on each call."""
    return AlertService()


def get_attack_service() -> AttackService:
    """Shared singleton wrapping the shared predictor (ML seam)."""
    return _attack_service
