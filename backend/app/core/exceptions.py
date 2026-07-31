# ---------------------------------------------------------------------------
# EdgeGuardian — Error handling
# ---------------------------------------------------------------------------
# Defines a domain-specific exception plus global exception handlers that are
# registered on the FastAPI app (see register_exception_handlers). This keeps
# error formatting consistent with the APIResponse envelope and out of main.py.
# ---------------------------------------------------------------------------
from fastapi import FastAPI, Request, status
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from starlette.exceptions import HTTPException as StarletteHTTPException

from app.core.logger import get_logger
from app.core.response import error_response

logger = get_logger("edgeguardian.errors")


class EdgeGuardianError(Exception):
    """Base class for expected, domain-level failures.

    Services raise this (instead of leaking arbitrary exceptions) so the API can
    return a clean, predictable error envelope with an appropriate status code.
    """

    def __init__(self, message: str, status_code: int = status.HTTP_400_BAD_REQUEST):
        super().__init__(message)
        self.message = message
        self.status_code = status_code


class ResourceNotFoundError(EdgeGuardianError):
    """Raised when a requested resource (device, data file, ...) is missing."""

    def __init__(self, message: str = "Resource not found"):
        super().__init__(message, status_code=status.HTTP_404_NOT_FOUND)


def register_exception_handlers(app: FastAPI) -> None:
    """Attach global exception handlers to the FastAPI application."""

    @app.exception_handler(EdgeGuardianError)
    async def _handle_domain_error(_: Request, exc: EdgeGuardianError):
        logger.warning("Domain error: %s", exc.message)
        return JSONResponse(
            status_code=exc.status_code,
            content=error_response(exc.message),
        )

    @app.exception_handler(RequestValidationError)
    async def _handle_validation_error(_: Request, exc: RequestValidationError):
        logger.info("Validation error: %s", exc.errors())
        return JSONResponse(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            content=error_response("Request validation failed", data=exc.errors()),
        )

    @app.exception_handler(StarletteHTTPException)
    async def _handle_http_error(_: Request, exc: StarletteHTTPException):
        return JSONResponse(
            status_code=exc.status_code,
            content=error_response(str(exc.detail)),
        )

    @app.exception_handler(Exception)
    async def _handle_unexpected_error(_: Request, exc: Exception):
        # Last line of defence — never leak stack traces to the client.
        logger.exception("Unhandled error: %s", exc)
        return JSONResponse(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            content=error_response("Internal server error"),
        )
