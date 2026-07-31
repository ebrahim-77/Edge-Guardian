# ---------------------------------------------------------------------------
# EdgeGuardian — Application configuration
# ---------------------------------------------------------------------------
# Settings are read from environment variables (loaded from a local .env file
# during development). On the Raspberry Pi deployment the same variables can be
# provided by systemd / the container runtime instead of a file.
# ---------------------------------------------------------------------------
from pathlib import Path

from dotenv import load_dotenv
import os

# Resolve important paths relative to this file so the app works regardless of
# the current working directory it is launched from.
#   app/core/config.py -> app/core -> app -> <backend root>
APP_DIR = Path(__file__).resolve().parent.parent          # .../backend/app
BASE_DIR = APP_DIR.parent                                  # .../backend
DATA_DIR = APP_DIR / "data"                                # .../backend/app/data
ML_DIR = APP_DIR / "ml"                                    # .../backend/app/ml

# Load the .env file located at the backend root (no-op if it does not exist).
load_dotenv(BASE_DIR / ".env")


def _get_bool(name: str, default: bool) -> bool:
    raw = os.getenv(name)
    if raw is None:
        return default
    return raw.strip().lower() in {"1", "true", "yes", "on"}


def _get_list(name: str, default: list[str]) -> list[str]:
    raw = os.getenv(name)
    if not raw:
        return default
    return [item.strip() for item in raw.split(",") if item.strip()]


class Settings:
    """Central, read-only application settings.

    A single shared instance (`settings`) is created below and imported wherever
    configuration is needed. Keeping this as a plain class (rather than scattered
    os.getenv calls) gives us one obvious place to see everything that is tunable.
    """

    # --- API metadata -----------------------------------------------------
    APP_NAME: str = os.getenv("APP_NAME", "EdgeGuardian API")
    APP_VERSION: str = os.getenv("APP_VERSION", "1.0.0")
    API_PREFIX: str = os.getenv("API_PREFIX", "/api")

    # --- CORS -------------------------------------------------------------
    # Comma-separated list, e.g. "http://localhost:5173,http://127.0.0.1:5173".
    # Defaults to "*" (all origins) for development convenience.
    CORS_ORIGINS: list[str] = _get_list("CORS_ORIGINS", ["*"])

    # --- Logging ----------------------------------------------------------
    LOG_LEVEL: str = os.getenv("LOG_LEVEL", "INFO").upper()

    # --- Paths ------------------------------------------------------------
    DATA_DIR: Path = DATA_DIR
    ML_DIR: Path = ML_DIR

    # --- Machine learning -------------------------------------------------
    # Absolute/relative path to the serialized LightGBM model. The model is NOT
    # loaded yet — see app/ml/predictor.py for the (future) joblib.load call.
    MODEL_PATH: str = os.getenv("MODEL_PATH", str(ML_DIR / "model.joblib"))
    # Toggle so ML inference can be enabled later without code changes.
    ML_ENABLED: bool = _get_bool("ML_ENABLED", False)


# Shared settings instance imported across the app.
settings = Settings()
