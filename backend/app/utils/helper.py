# ---------------------------------------------------------------------------
# EdgeGuardian — Generic helpers
# ---------------------------------------------------------------------------
import json
from pathlib import Path
from typing import Any

from app.core.config import settings
from app.core.exceptions import ResourceNotFoundError
from app.core.logger import get_logger

logger = get_logger("edgeguardian.helper")


def load_json_data(filename: str) -> Any:
    """
    Load and parse a JSON file from the configured data directory.

    Raises ResourceNotFoundError if the file is missing so the API layer can
    turn it into a clean 404 instead of a 500.
    """
    path: Path = settings.DATA_DIR / filename
    if not path.exists():
        logger.error("Data file not found: %s", path)
        raise ResourceNotFoundError(f"Data file '{filename}' not found")

    with path.open("r", encoding="utf-8") as fh:
        return json.load(fh)


def round_to(value: float, digits: int = 2) -> float:
    """Round a float defensively (guards against None)."""
    if value is None:
        return 0.0
    return round(float(value), digits)


def humanize_uptime(seconds: float) -> str:
    """Turn a duration in seconds into a compact 'Xd Yh Zm' string."""
    seconds = int(seconds)
    days, rem = divmod(seconds, 86400)
    hours, rem = divmod(rem, 3600)
    minutes, _ = divmod(rem, 60)

    parts = []
    if days:
        parts.append(f"{days}d")
    if hours:
        parts.append(f"{hours}h")
    parts.append(f"{minutes}m")
    return " ".join(parts)
