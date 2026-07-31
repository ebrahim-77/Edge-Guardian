# ---------------------------------------------------------------------------
# EdgeGuardian — API router aggregator
# ---------------------------------------------------------------------------
# Combines every domain router under a single APIRouter so main.py only has to
# include ONE router (requirement #16 — keep main.py minimal). Individual
# routers already declare their own prefixes (/system, /network, ...); this
# aggregator is mounted under settings.API_PREFIX (/api) in main.py, producing
# the final paths /api/system, /api/network, etc.
# ---------------------------------------------------------------------------
from fastapi import APIRouter

from app.api import alerts, attacks, devices, health, network, system

api_router = APIRouter()

api_router.include_router(system.router)
api_router.include_router(network.router)
api_router.include_router(devices.router)
api_router.include_router(alerts.router)
api_router.include_router(attacks.router)
api_router.include_router(health.router)
