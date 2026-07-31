# ---------------------------------------------------------------------------
# EdgeGuardian — Attack predictor (INTERFACE ONLY)
# ---------------------------------------------------------------------------
# This is the single integration point for the LightGBM intrusion-detection
# model. Prediction is NOT implemented yet.
#
# WHERE THE MODEL WILL BE LOADED:
#   The trained LightGBM model will be persisted (e.g. via joblib) and its
#   path is already configured as `settings.MODEL_PATH`. In `load()` below,
#   the future implementation will do roughly:
#
#       import joblib
#       self._model = joblib.load(settings.MODEL_PATH)
#
#   and `predict()` will run:
#
#       vector = self._preprocessor.transform(raw_features)
#       proba  = self._model.predict([vector])
#       ... map proba -> AttackPrediction ...
#
# HOW THE SWAP HAPPENS (requirement #13):
#   app/services/attack_service.py currently calls `_classify(...)` (a mock).
#   To go live, that one line becomes:
#
#       prediction = predictor.predict(features)
#
#   No router or frontend code changes, because AttackPrediction is a stable
#   contract (see app/models/attack.py).
# ---------------------------------------------------------------------------
from typing import Any, Dict

from app.core.config import settings
from app.core.logger import get_logger
from app.ml.preprocess import Preprocessor
from app.models.attack import AttackPrediction

logger = get_logger("edgeguardian.ml.predictor")


class Predictor:
    """
    Wraps the LightGBM model behind a stable `predict()` interface.

    The class is intentionally instantiable now (so dependency injection and
    wiring can be built and tested) while prediction stays unimplemented.
    """

    def __init__(self) -> None:
        self._model = None  # will hold the loaded LightGBM booster
        self._preprocessor = Preprocessor()
        self._loaded = False

    def load(self) -> None:
        """
        Load the trained model from `settings.MODEL_PATH`.

        NOT IMPLEMENTED. Guarded by `settings.ML_ENABLED` so the app can boot
        on machines without a model file. The future body will use joblib as
        described in the module docstring above.
        """
        if not settings.ML_ENABLED:
            logger.info("ML disabled (ML_ENABLED=false) — predictor not loaded.")
            return
        # TODO(ml): self._model = joblib.load(settings.MODEL_PATH); self._loaded = True
        logger.info("Predictor.load() is a stub — LightGBM integration pending.")

    @property
    def is_ready(self) -> bool:
        return self._loaded

    def predict(self, raw_features: Dict[str, Any]) -> AttackPrediction:
        """
        Classify a network flow into an AttackPrediction.

        NOT IMPLEMENTED — this is the exact method the attack service will call
        once the model is trained. It returns the stable AttackPrediction
        contract so downstream code never has to change.
        """
        raise NotImplementedError(
            "Prediction is not implemented yet. When the LightGBM model is "
            "ready, this method loads/uses it and returns an AttackPrediction."
        )


# Module-level singleton so services and DI providers share one instance
# (and therefore one loaded model) across the app.
predictor = Predictor()
