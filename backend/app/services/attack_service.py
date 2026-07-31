# ---------------------------------------------------------------------------
# EdgeGuardian — Attack service
# ---------------------------------------------------------------------------
# This service is the seam between the API/frontend and the ML model.
#
# >>> REQUIREMENT #13 — SINGLE-FUNCTION SWAP <<<
# Today, `classify_flow()` produces an AttackPrediction using the mock
# `_classify()` helper. When the LightGBM model is ready, the ONLY change
# needed is to replace this one line inside `classify_flow()`:
#
#         prediction = self._classify(features)          # mock (current)
#         prediction = self.predictor.predict(features)  # real  (future)
#
# Because both paths return the SAME AttackPrediction contract
# (app/models/attack.py), the routers and the React frontend are unaffected.
# ---------------------------------------------------------------------------
from typing import Any, Dict, List

from app.core.exceptions import ResourceNotFoundError
from app.core.logger import get_logger
from app.ml.predictor import Predictor
from app.models.attack import Attack, AttackPrediction
from app.utils.constants import ATTACKS_FILE
from app.utils.helper import load_json_data

logger = get_logger("edgeguardian.service.attack")


class AttackService:
    """
    Serves historical attack records (mock JSON) and exposes the single
    classification seam for future ML integration.

    The predictor is injected so the same singleton (and, later, the same
    loaded model) is shared app-wide via dependency injection.
    """

    def __init__(self, predictor: Predictor):
        self.predictor = predictor

    # ---- Historical attack log (mock JSON) --------------------------------

    def get_all(self) -> List[Attack]:
        raw = load_json_data(ATTACKS_FILE)
        return [Attack(**item) for item in raw]

    def get_by_id(self, attack_id: str) -> Attack:
        for attack in self.get_all():
            if attack.id == attack_id:
                return attack
        raise ResourceNotFoundError(f"Attack '{attack_id}' not found")

    # ---- Classification seam (requirement #13) ----------------------------

    def classify_flow(self, features: Dict[str, Any]) -> AttackPrediction:
        """
        Classify a raw network-flow feature mapping into an AttackPrediction.

        Currently returns a deterministic mock prediction. To go live, replace
        the single marked line below with `self.predictor.predict(features)` —
        nothing else in the codebase changes.
        """
        # === SINGLE SWAP POINT (see class docstring / requirement #13) ======
        prediction = self._classify(features)
        # prediction = self.predictor.predict(features)   # <-- future one-liner
        # ====================================================================
        return prediction

    # ---- Mock classifier (placeholder until LightGBM is wired in) ---------

    def _classify(self, features: Dict[str, Any]) -> AttackPrediction:
        """
        Temporary stand-in for the model. Returns a benign prediction so the
        API contract is exercisable end-to-end without a trained model.

        This helper is deleted once `classify_flow()` calls the real predictor.
        """
        logger.debug("Mock classification for features: %s", features)
        return AttackPrediction(
            attack_type="Benign",
            confidence=0.5,
            severity="low",
        )
