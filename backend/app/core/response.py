# ---------------------------------------------------------------------------
# EdgeGuardian — Standard API response envelope
# ---------------------------------------------------------------------------
# Every endpoint returns the same top-level shape so the React dashboard can
# handle success and failure uniformly:
#
#   { "success": true,  "message": "...", "data": <payload> }
#   { "success": false, "message": "...", "data": null }
# ---------------------------------------------------------------------------
from typing import Any, Generic, Optional, TypeVar

from pydantic import BaseModel

T = TypeVar("T")


class APIResponse(BaseModel, Generic[T]):
    """Generic success/error envelope used by all routers."""

    success: bool = True
    message: str = "OK"
    data: Optional[T] = None


def success_response(data: Any = None, message: str = "OK") -> dict:
    """Build a success envelope as a plain dict (JSON-serialisable)."""
    return {"success": True, "message": message, "data": data}


def error_response(message: str, data: Any = None) -> dict:
    """Build an error envelope as a plain dict (JSON-serialisable)."""
    return {"success": False, "message": message, "data": data}
