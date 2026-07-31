# ---------------------------------------------------------------------------
# EdgeGuardian — Attacks router  (/api/attacks)
# ---------------------------------------------------------------------------
# Serves the historical attack log (mock JSON today) and exposes the flow
# classification endpoint. Classification currently returns a mock prediction;
# when the LightGBM model is wired in, ONLY the single line inside
# AttackService.classify_flow() changes — this router and its response contract
# stay identical (requirement #13).
# ---------------------------------------------------------------------------
from typing import Any, Dict, List

from fastapi import APIRouter, Body, Depends

from app.api.dependencies import get_attack_service
from app.core.response import APIResponse, success_response
from app.models.attack import Attack, AttackPrediction
from app.services.attack_service import AttackService

router = APIRouter(prefix="/attacks", tags=["attacks"])


@router.get("", response_model=APIResponse[List[Attack]])
def list_attacks(service: AttackService = Depends(get_attack_service)):
    """Return the historical attack log."""
    attacks = service.get_all()
    return success_response(data=attacks, message="Attacks retrieved")


@router.get("/{attack_id}", response_model=APIResponse[Attack])
def get_attack(attack_id: str, service: AttackService = Depends(get_attack_service)):
    """Return a single attack record by id (404 if not found)."""
    attack = service.get_by_id(attack_id)
    return success_response(data=attack, message="Attack retrieved")


@router.post("/classify", response_model=APIResponse[AttackPrediction])
def classify_flow(
    features: Dict[str, Any] = Body(
        ..., description="Raw network-flow feature mapping to classify"
    ),
    service: AttackService = Depends(get_attack_service),
):
    """
    Classify a network flow into an AttackPrediction.

    Returns a mock prediction until the LightGBM model is integrated; the
    response shape never changes (see AttackService.classify_flow).
    """
    prediction = service.classify_flow(features)
    return success_response(data=prediction, message="Flow classified")
