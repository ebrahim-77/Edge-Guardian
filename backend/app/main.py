# ---------------------------------------------------------------------------
# EdgeGuardian — Application entry point
# ---------------------------------------------------------------------------
# Deliberately minimal (requirement #16): main.py ONLY
#   1. configures logging,
#   2. creates the FastAPI app (metadata from settings),
#   3. enables CORS from config,
#   4. registers global exception handlers,
#   5. includes the aggregated API router under the /api prefix.
#
# All business logic lives in services/ and routers live in api/. Run with:
#   uvicorn app.main:app --reload
# ---------------------------------------------------------------------------
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.router import api_router
from app.core.config import settings
from app.core.exceptions import register_exception_handlers
from app.core.logger import configure_logging, get_logger

# Configure logging before anything else emits records.
configure_logging()
logger = get_logger("edgeguardian.main")

# --- Application ------------------------------------------------------------
app = FastAPI(title=settings.APP_NAME, version=settings.APP_VERSION)

# --- CORS -------------------------------------------------------------------
# Origins come from config/.env (defaults to "*" for development).
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Global error handling --------------------------------------------------
register_exception_handlers(app)

# --- Routers ----------------------------------------------------------------
# Every domain router is mounted under /api (e.g. /api/system, /api/network).
app.include_router(api_router, prefix=settings.API_PREFIX)

logger.info("%s v%s initialised", settings.APP_NAME, settings.APP_VERSION)


@app.get("/", tags=["root"])
def root():
    """Simple liveness message for the API root."""
    return {"message": "EdgeGuardian Backend Running"}
